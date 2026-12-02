import type { Structure } from './types'

const api = (name: string, description: string, complexity: string) => ({
  name, description, complexity,
})

export const structures: Structure[] = [
  {
    id: 'vector', name: 'vector', category: '基础容器', kind: 'STL 顺序容器',
    summary: '连续存储的动态数组，支持随机访问和尾部追加。',
    aliases: ['动态数组', '数组', '向量', 'std::vector'],
    concept: 'vector<T> 按顺序保存元素，可以通过下标直接访问。size() 表示现有元素数，capacity() 表示无需重新分配即可容纳的元素数。',
    scenarios: ['用一维数组保存动态规划状态。', '在回溯时通过尾部追加与删除维护当前路径。'],
    declaration: 'std::vector<int> nums{3, 1, 4};\nstd::vector<int> dp(10, 0);',
    apis: [
      api('v[i] / v.at(i)', '按下标访问。at 会进行边界检查。', 'O(1)'),
      api('v.push_back(x)', '在尾部追加，空间不足时重新分配。', '均摊 O(1)，单次最坏 O(n)'),
      api('v.pop_back()', '删除最后一个元素，要求容器非空。', 'O(1)'),
      api('v.erase(it)', '删除指定元素，并前移后续元素。', '最坏 O(n)'),
      api('v.reserve(k)', '预留容量，保留原有元素数。', '未扩容 O(1)，扩容 O(n)'),
    ],
    code: `#include <cassert>
#include <vector>

// 原地将非零元素移到前面，保持原相对顺序。
void moveZeroes(std::vector<int>& nums) {
    std::size_t write = 0;
    for (int x : nums) {
        if (x != 0) nums[write++] = x;
    }
    while (write < nums.size()) nums[write++] = 0;
}

int main() {
    std::vector<int> nums{0, 1, 0, 3, 12};
    moveZeroes(nums);
    assert((nums == std::vector<int>{1, 3, 12, 0, 0}));
}`,
    pitfalls: ['reserve(10) 后若 size() 仍为 0，写 v[0] 会越界。需要元素时调用 resize(10)。', '重新分配会使原有指针、引用和迭代器失效。erase 后可用其返回的迭代器继续遍历。'],
    problems: [283, 238, 46, 198],
  },
  {
    id: 'string', name: 'string', category: '基础容器', kind: '标准库字符串',
    summary: '管理连续的字符序列，支持下标、切片和原地修改。',
    aliases: ['字符串', '子串', 'std::string'],
    concept: 'std::string 是 basic_string<char> 的别名。下标以 char 为单位；刷题中若输入限于 ASCII，每个下标就对应一个字符。',
    scenarios: ['在滑动窗口中用两个下标表示子串，找到答案后再复制。', '排序字符串以构造字母异位词的分组键。'],
    declaration: 'std::string word = "algorithm";\nstd::string repeated(3, \'a\');',
    apis: [
      api('s.size()', '返回字符单元数量。', 'O(1)'),
      api('s[i] / s.at(i)', '读取或修改指定位置的字符。', 'O(1)'),
      api('s.push_back(c)', '追加一个字符。', '均摊 O(1)'),
      api('s.substr(pos, len)', '从 pos 开始复制至多 len 个字符。', 'O(k)，k 为实际复制长度'),
      api('s.pop_back()', '删除末尾字符，要求非空。', 'O(1)'),
    ],
    code: `#include <algorithm>
#include <cassert>
#include <string>

bool isAnagram(std::string a, std::string b) {
    if (a.size() != b.size()) return false;
    std::sort(a.begin(), a.end());
    std::sort(b.begin(), b.end());
    return a == b;
}

int main() {
    assert(isAnagram("eat", "tea"));
    assert(!isAnagram("ab", "aa"));
}`,
    pitfalls: ['substr 的第二个参数表示长度。把结束下标当长度会复制多余字符。', '查找失败时 find 返回 std::string::npos。UTF-8 中文字符可能占多个字节。'],
    problems: [3, 49, 76, 438, 394],
  },
  {
    id: 'unordered_map', name: 'unordered_map', category: '基础容器', kind: 'STL 无序关联容器',
    summary: '使用哈希表保存唯一键及其对应值，适合计数和快速检索。',
    aliases: ['哈希表', '散列表', '哈希映射', '字典', 'hash map', 'std::unordered_map'],
    concept: '哈希函数把键映射到桶，再通过相等比较确认键。查找、单键插入和删除通常为常数时间，大量哈希冲突时可能退化为线性时间。',
    scenarios: ['保存已访问数值的下标，快速寻找两数之和的补数。', '统计各前缀和的出现次数。'],
    declaration: 'std::unordered_map<int, int> index;\nstd::unordered_map<std::string, int> count;',
    apis: [
      api('m.find(key)', '返回键的迭代器，缺失时返回 m.end()。', '平均 O(1)，最坏 O(n)'),
      api('m[key]', '访问值，键缺失时插入值初始化的元素。', '平均 O(1)，最坏 O(n)'),
      api('m.emplace(key, value)', '仅在键缺失时插入，返回迭代器和成功标记。', '平均 O(1)，最坏 O(n)'),
      api('m.erase(key)', '删除该键，返回移除数量 0 或 1。', '平均 O(1)，最坏 O(n)'),
    ],
    code: `#include <cassert>
#include <limits>
#include <unordered_map>
#include <vector>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> index;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        long long need = static_cast<long long>(target) - nums[i];
        if (need >= std::numeric_limits<int>::min() &&
            need <= std::numeric_limits<int>::max()) {
            auto it = index.find(static_cast<int>(need));
            if (it != index.end()) return {it->second, i};
        }
        index[nums[i]] = i;
    }
    return {};
}

int main() {
    assert((twoSum({3, 3}, 6) == std::vector<int>{0, 1}));
}`,
    pitfalls: ['仅检查存在性时使用 find 或 count。用 m[key] 查询会意外插入缺失键。', '迭代次序没有排序保证。复杂度按常数时间哈希及比较计，字符串键还需计入字符处理成本。'],
    problems: [1, 49, 560, 146, 347],
  },
  {
    id: 'unordered_set', name: 'unordered_set', category: '基础容器', kind: 'STL 无序关联容器',
    summary: '以哈希方式存储唯一键，用于去重与成员查询。',
    aliases: ['哈希集合', '散列集合', '去重', 'hash set', 'std::unordered_set'],
    concept: '集合只保存键，同一个键最多出现一次。哈希桶支持快速成员判断，可以用作独立的访问标记。',
    scenarios: ['从没有前驱的元素开始扩展最长连续序列。', '遍历链表时用节点地址记录已访问节点，识别环。'],
    declaration: 'std::unordered_set<int> seen;\nstd::unordered_set<int> keys{1, 2, 3};',
    apis: [
      api('s.insert(x)', '插入键，返回值的 second 表示是否第一次插入。', '平均 O(1)，最坏 O(n)'),
      api('s.count(x)', '存在返回 1，否则返回 0。', '平均 O(1)，最坏 O(n)'),
      api('s.find(x)', '找到则返回迭代器，否则返回 s.end()。', '平均 O(1)，最坏 O(n)'),
      api('s.erase(x)', '移除键，返回移除数量。', '平均 O(1)，最坏 O(n)'),
    ],
    code: `#include <algorithm>
#include <cassert>
#include <unordered_set>
#include <vector>

int longestConsecutive(const std::vector<int>& nums) {
    std::unordered_set<long long> keys(nums.begin(), nums.end());
    int best = 0;
    for (long long x : keys) {
        if (keys.count(x - 1)) continue;
        long long end = x;
        while (keys.count(end + 1)) ++end;
        best = std::max(best, static_cast<int>(end - x + 1));
    }
    return best;
}

int main() {
    assert(longestConsecutive({100, 4, 200, 1, 3, 2, 2}) == 4);
}`,
    pitfalls: ['C++17 判断包含关系可使用 count 或 find，contains 从 C++20 起提供。', '从哈希集合遍历唯一值，避免遇到重复的序列起点时反复向后查找。'],
    problems: [128, 141, 160],
  },
  {
    id: 'map', name: 'map', category: '基础容器', kind: 'STL 有序关联容器',
    summary: '按键排序的键值映射，支持对数时间的边界查找。',
    aliases: ['有序映射', '有序字典', '平衡树', 'std::map'],
    concept: 'map 根据比较器维护键序，默认按升序排列。每一对等价键只保存一个条目。',
    scenarios: ['按字符有序统计频率。', '将排序后的单词用作键，分组后按键序遍历。'],
    declaration: 'std::map<std::string, int> counts;',
    apis: [
      api('m[key]', '访问或插入键对应的值。', 'O(log n)'),
      api('m.find(key)', '精确查找一个键。', 'O(log n)'),
      api('m.lower_bound(key)', '返回首个不小于 key 的条目（默认升序）。', 'O(log n)'),
      api('m.erase(key)', '删除键对应的条目。', 'O(log n)'),
    ],
    code: `#include <algorithm>
#include <cassert>
#include <map>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> words{"eat", "tea", "bat"};
    std::map<std::string, std::vector<std::string>> groups;
    for (const auto& word : words) {
        std::string key = word;
        std::sort(key.begin(), key.end());
        groups[key].push_back(word);
    }
    assert(groups.at("aet").size() == 2);
    assert(groups.size() == 2);
}`,
    pitfalls: ['比较器应满足严格弱序。使用 <= 作比较会破坏有序容器的要求。', 'O(log n) 计的是键比较次数。字符串比较每次还取决于公共前缀长度。'],
    problems: [49, 347],
  },
  {
    id: 'set', name: 'set', category: '基础容器', kind: 'STL 有序关联容器',
    summary: '按比较器排序并去重，适合维护需要顺序的键集合。',
    aliases: ['有序集合', '平衡搜索树', 'std::set'],
    concept: 'set 的迭代器按键序遍历元素。默认比较器下，begin() 指向最小值，rbegin() 指向最大值。',
    scenarios: ['有序去重后扫描连续整数区间。', '查找首个大于等于给定阈值的元素。'],
    declaration: 'std::set<int> keys{3, 1, 2};',
    apis: [
      api('s.insert(x)', '插入唯一键。', 'O(log n)'),
      api('s.lower_bound(x)', '返回首个不小于 x 的键，或 end()。', 'O(log n)'),
      api('s.upper_bound(x)', '返回首个大于 x 的键，或 end()。', 'O(log n)'),
      api('s.erase(x)', '按键删除。', 'O(log n)'),
    ],
    code: `#include <algorithm>
#include <cassert>
#include <set>
#include <vector>

int longestRun(const std::vector<int>& nums) {
    std::set<int> keys(nums.begin(), nums.end());
    int best = 0, run = 0;
    long long prev = 0;
    for (int x : keys) {
        run = (run > 0 && prev + 1 == x) ? run + 1 : 1;
        best = std::max(best, run);
        prev = x;
    }
    return best;
}

int main() {
    assert(longestRun({4, 1, 3, 2, 2}) == 4);
}`,
    pitfalls: ['set 自动去重，需要记录重复元素时选用 multiset 或频率表。', '成员 lower_bound 可沿树查找。对 set 使用通用 std::lower_bound 可能需要线性次数的迭代器移动。'],
    problems: [128],
  },
  {
    id: 'stack', name: 'stack', category: '线性结构', kind: 'STL 容器适配器',
    summary: '后进先出的栈，只从栈顶访问和移除元素。',
    aliases: ['栈', '后进先出', 'LIFO', 'std::stack'],
    concept: 'stack<T> 默认包装 deque<T>。最新压入的元素位于栈顶，适合保存尚未完成的嵌套状态。',
    scenarios: ['为每个左括号保存其期望的闭括号。', '用显式栈模拟递归调用或保存待遍历的树节点。'],
    declaration: 'std::stack<char> expected;',
    apis: [
      api('s.push(x)', '将元素压入栈顶。', 'O(1)，默认底层容器'),
      api('s.top()', '访问栈顶，要求非空。', 'O(1)'),
      api('s.pop()', '移除栈顶，要求非空。', 'O(1)，默认底层容器'),
      api('s.empty()', '检查是否为空。', 'O(1)'),
    ],
    code: `#include <cassert>
#include <stack>
#include <string>

bool isValid(const std::string& text) {
    std::stack<char> expected;
    for (char c : text) {
        if (c == '(') expected.push(')');
        else if (c == '[') expected.push(']');
        else if (c == '{') expected.push('}');
        else {
            if (expected.empty() || expected.top() != c) return false;
            expected.pop();
        }
    }
    return expected.empty();
}

int main() {
    assert(isValid("([])"));
    assert(!isValid("([)]"));
}`,
    pitfalls: ['pop() 返回 void。需要栈顶值时先用 top() 读取，再 pop()。', 'top() 和 pop() 都要求栈非空。'],
    problems: [20, 155, 394, 94],
  },
  {
    id: 'queue', name: 'queue', category: '线性结构', kind: 'STL 容器适配器',
    summary: '先进先出的队列，常用于广度优先遍历。',
    aliases: ['队列', '先进先出', 'BFS', 'FIFO', 'std::queue'],
    concept: 'queue<T> 默认包装 deque<T>。从队尾加入，从队首取出，保留元素到达的先后顺序。',
    scenarios: ['二叉树层序遍历时按层消耗队首节点。', '拓扑排序时保存当前入度为零的顶点。'],
    declaration: 'std::queue<int> frontier;',
    apis: [
      api('q.push(x)', '从队尾加入元素。', 'O(1)，默认底层容器'),
      api('q.front() / q.back()', '读取队首或队尾，要求非空。', 'O(1)'),
      api('q.pop()', '移除队首，要求非空。', 'O(1)，默认底层容器'),
      api('q.size()', '返回当前元素数。', 'O(1)'),
    ],
    code: `#include <cassert>
#include <queue>
#include <vector>

int main() {
    std::vector<std::vector<int>> edges{{1, 2}, {3}, {3}, {}};
    std::vector<int> dist(edges.size(), -1);
    std::queue<int> q;
    q.push(0);
    dist[0] = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : edges[u]) {
            if (dist[v] != -1) continue;
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
    assert((dist == std::vector<int>{0, 1, 1, 2}));
}`,
    pitfalls: ['queue 访问队首使用 front()，栈和优先队列访问栈顶或堆顶使用 top()。', '按层 BFS 时先记录本层的 q.size()。循环过程中队列大小会随出入队改变。'],
    problems: [102, 994, 207],
  },
  {
    id: 'deque', name: 'deque', category: '线性结构', kind: 'STL 顺序容器',
    summary: '支持两端增删与随机访问的双端队列。',
    aliases: ['双端队列', '双向队列', 'std::deque'],
    concept: 'deque 同时开放队首和队尾，并支持常数时间下标访问。常见实现采用分段存储。',
    scenarios: ['从队首淘汰过期下标、从队尾删除劣势候选，维护滑动窗口最值。', '在需要从两端扩展时保存当前序列。'],
    declaration: 'std::deque<int> candidates;',
    apis: [
      api('d.push_front(x) / d.push_back(x)', '从指定端插入。', 'O(1)'),
      api('d.pop_front() / d.pop_back()', '从指定端移除，要求非空。', 'O(1)'),
      api('d.front() / d.back()', '读取两端，要求非空。', 'O(1)'),
      api('d[i]', '访问第 i 个元素。', 'O(1)'),
    ],
    code: `#include <cassert>
#include <deque>

int main() {
    std::deque<int> window{2, 3};
    window.push_front(1);
    window.push_back(4);
    assert(window[2] == 3);
    window.pop_front();
    window.pop_back();
    assert(window.front() == 2 && window.back() == 3);
}`,
    pitfalls: ['随机访问不代表整段内存连续。不能用 &d[0] 加偏移来遍历整个 deque。', '两端插入会使已有迭代器失效；保存索引时也要注意头部插入改变了位置。'],
    problems: [239],
  },
  {
    id: 'list', name: 'list', category: '线性结构', kind: 'STL 顺序容器',
    summary: '双向链表，已知迭代器时可常数时间移动或删除节点。',
    aliases: ['双向链表', '链表', 'LRU', 'std::list', 'ListNode'],
    concept: 'std::list<T> 支持双向遍历。Hot100 常规单链表题使用 ListNode { int val; ListNode* next; }；LRU 缓存适合用 std::list 配合哈希表定位和移动节点。',
    scenarios: ['LRU 缓存中把刚访问的节点移至表头。', '已经掌握节点位置时，频繁地插入或删除。'],
    declaration: 'std::list<int> recent;\nstruct ListNode { int val; ListNode* next; };',
    apis: [
      api('l.push_front(x) / l.push_back(x)', '向表头或表尾插入。', 'O(1)'),
      api('l.erase(it)', '删除指定节点，返回其后继迭代器。', 'O(1)'),
      api('l.splice(pos, l, it)', '在同一链表内，将单个节点移到 pos 前面。', 'O(1)'),
      api('std::find(l.begin(), l.end(), x)', '按值寻找第一个相等元素。', 'O(n)'),
    ],
    code: `#include <cassert>
#include <list>
#include <unordered_map>

int main() {
    // 表头最近使用，索引中保存节点迭代器。
    std::list<int> recent{2, 1};
    std::unordered_map<int, std::list<int>::iterator> pos;
    for (auto it = recent.begin(); it != recent.end(); ++it)
        pos[*it] = it;

    recent.splice(recent.begin(), recent, pos.at(1));
    assert(recent.front() == 1);
    assert(*pos.at(1) == 1);
    int oldest = recent.back();
    pos.erase(oldest);
    recent.pop_back();
    assert(recent.size() == 1);
}`,
    pitfalls: ['list 不支持下标。先搜索再删除的总成本是 O(n)。', 'erase 会使被删除节点的迭代器失效。LRU 中删除链表节点时需同步清理哈希索引。'],
    problems: [146],
  },
  {
    id: 'priority_queue', name: 'priority_queue', category: '树与堆', kind: 'STL 容器适配器',
    summary: '按优先级取得堆顶，适合维护动态最值与 Top K。',
    aliases: ['优先队列', '堆', '大顶堆', '小顶堆', '最大堆', '最小堆', 'heap', 'std::priority_queue'],
    concept: '默认比较器 std::less<T> 使最大元素位于堆顶。改用 std::greater<T> 可建立小顶堆，让最小元素最先出队。',
    scenarios: ['用大小为 k 的小顶堆保留最大的 k 个元素。', '合并 k 个有序链表时，只把各个链表的当前头节点放入堆中。'],
    declaration: 'std::priority_queue<int> maxHeap;\nstd::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;',
    apis: [
      api('q.top()', '读取优先级最高的元素，要求非空。', 'O(1)'),
      api('q.push(x)', '追加并向上调整堆。', 'O(log n) 次比较；默认 vector 扩容时移动 O(n)'),
      api('q.pop()', '移除堆顶并恢复堆序，要求非空。', 'O(log n)，默认底层容器'),
      api('q.size() / q.empty()', '查询元素数或是否为空。', 'O(1)'),
    ],
    code: `#include <cassert>
#include <functional>
#include <queue>
#include <vector>

int main() {
    const std::size_t k = 2;
    std::priority_queue<int, std::vector<int>, std::greater<int>> heap;
    for (int x : {3, 2, 1, 5, 6, 4}) {
        heap.push(x);
        if (heap.size() > k) heap.pop();
    }
    assert(heap.top() == 5); // 第二大的元素
}`,
    pitfalls: ['top() 返回只读引用。需要保留堆顶值时应在 pop() 前复制。', 'priority_queue 仅保证堆顶最优。无法直接遍历出有序序列，也没有任意删除接口。'],
    problems: [215, 347, 23, 295],
  },
  {
    id: 'binary-tree', name: '二叉树', category: '树与堆', kind: '自定义数据结构',
    summary: '每个节点至多有两个子节点，可用递归或显式队列遍历。',
    aliases: ['TreeNode', 'binary tree', '二叉树节点', '树遍历', 'DFS', 'BFS'],
    concept: '使用 LeetCode 常见节点定义，val 存放值，left 与 right 指向两棵子树的根。下面的操作由遍历代码实现。设 n 为节点数，h 为树高。',
    scenarios: ['后序遍历先获得左右子树的信息，再计算当前节点的状态。', '用队列从根开始按深度取得每一层的节点。'],
    declaration: 'struct TreeNode {\n    int val;\n    TreeNode* left;\n    TreeNode* right;\n};',
    apis: [
      api('node->left / node->right', '取得非空节点的子节点指针。', 'O(1)'),
      api('maxDepth(root)', '递归求左右子树深度并加一。', 'O(n) 时间，O(h) 调用栈'),
      api('层序遍历', '用队列从根逐层访问所有节点。', 'O(n) 时间，O(w) 空间，w 为最大层宽'),
    ],
    code: `#include <algorithm>
#include <cassert>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
}

int main() {
    TreeNode root(3), left(9), right(20);
    root.left = &left;
    root.right = &right;
    assert(maxDepth(&root) == 2);
    assert(maxDepth(nullptr) == 0);
}`,
    pitfalls: ['读取 root->left 或 root->val 前先处理空树。', '退化成链的树高可达 n；输入很深时可改用显式栈或队列。'],
    problems: [94, 104, 102, 226, 543],
  },
  {
    id: 'bst', name: '二叉搜索树', category: '树与堆', kind: '自定义数据结构',
    summary: '利用整棵子树的键序逐层缩小查询范围。',
    aliases: ['BST', 'binary search tree', '搜索二叉树', '有序树'],
    concept: '在键互异的 BST 中，左子树所有值小于根，右子树所有值大于根。中序遍历结果严格递增。普通 BST 的高度取决于树形。',
    scenarios: ['中序遍历到第 k 个节点时取出第 k 小值。', '通过递归传递允许的上下界，判断整棵树是否合法。'],
    declaration: 'struct TreeNode { int val; TreeNode* left; TreeNode* right; };',
    apis: [
      api('查找一个键', '根据键与当前节点的大小关系选择一棵子树。', 'O(h)，平衡时 O(log n)，最坏 O(n)'),
      api('中序遍历', '依次访问左子树、当前节点、右子树。', 'O(n) 时间，O(h) 辅助空间'),
      api('验证上下界', '为每个节点维护允许值域并递归缩小。', 'O(n) 时间，O(h) 调用栈'),
    ],
    code: `#include <cassert>
#include <limits>

struct TreeNode {
    int val;
    TreeNode* left = nullptr;
    TreeNode* right = nullptr;
};

bool valid(TreeNode* root, long long low, long long high) {
    if (!root) return true;
    if (root->val <= low || root->val >= high) return false;
    return valid(root->left, low, root->val) &&
           valid(root->right, root->val, high);
}

int main() {
    TreeNode left{1}, right{3}, root{2, &left, &right};
    assert(valid(&root, std::numeric_limits<long long>::lowest(),
                        std::numeric_limits<long long>::max()));
}`,
    pitfalls: ['只比较节点和两个直接孩子，可能遗漏更深处违反祖先边界的节点。', 'BST 不保证平衡。计算查找复杂度时应以树高 h 为准。'],
    problems: [98, 230, 108],
  },
  {
    id: 'graph', name: '图（邻接表）', category: '特殊结构', kind: '图的存储方式',
    summary: '为每个顶点保存相邻顶点列表，适合遍历稀疏图。',
    aliases: ['图论', '邻接表', '图', 'adjacency list', 'DFS', 'BFS', '拓扑排序'],
    concept: '用 vector<vector<int>> 表示出边。n 个顶点和 m 条有向边占用 O(n + m) 空间；无向边需在两个端点各记录一次。',
    scenarios: ['用有向边表达先修课程到后续课程的依赖关系。', '通过 DFS 或 BFS 统计连通块或寻找无权图最短距离。'],
    declaration: 'std::vector<std::vector<int>> edges(n);\nedges[from].push_back(to);',
    apis: [
      api('edges[u].push_back(v)', '记录有向边 u → v。', '均摊 O(1)'),
      api('edges[u].size()', '查询顶点 u 的出度。', 'O(1)'),
      api('for (int v : edges[u])', '遍历顶点 u 的全部出边。', 'O(deg⁺(u))'),
      api('全图 DFS / BFS', '从每个未访问的顶点开始遍历。', 'O(n + m)'),
    ],
    code: `#include <cassert>
#include <queue>
#include <vector>

bool hasTopologicalOrder(const std::vector<std::vector<int>>& edges) {
    std::vector<int> in(edges.size());
    for (const auto& next : edges)
        for (int v : next) ++in[v];
    std::queue<int> ready;
    for (int u = 0; u < static_cast<int>(in.size()); ++u)
        if (in[u] == 0) ready.push(u);

    std::size_t done = 0;
    while (!ready.empty()) {
        int u = ready.front();
        ready.pop();
        ++done;
        for (int v : edges[u])
            if (--in[v] == 0) ready.push(v);
    }
    return done == edges.size();
}

int main() {
    assert(hasTopologicalOrder({{1}, {2}, {}}));
    assert(!hasTopologicalOrder({{1}, {0}}));
}`,
    pitfalls: ['添加边之前先分配全部顶点的邻接表，孤立点也占一个位置。', '课程表题中 [a,b] 表示 b 是 a 的先修课。按先修课指向后修课建边时应加入 b → a。'],
    problems: [207, 200, 994],
  },
  {
    id: 'dsu', name: '并查集', category: '特殊结构', kind: '自定义数据结构',
    summary: '通过代表元维护集合，适合增量合并和连通性判断。',
    aliases: ['Union Find', 'Disjoint Set Union', 'DSU', '连通块', '路径压缩'],
    concept: '每个元素有一个父节点。根代表整个集合，find 查找根，unite 将两棵不同的树合并。按大小合并与路径压缩配合使用。',
    scenarios: ['把网格中相邻的陆地合并到同一连通块。', '将相邻整数连接起来，根据集合大小统计最长连续序列。'],
    declaration: '// 使用下方自定义类\nDSU groups(n);',
    apis: [
      api('DSU(n)', '将编号 0 到 n−1 初始化为独立集合。', 'O(n) 时间和空间'),
      api('find(x)', '查找代表元并执行路径压缩。', '均摊 O(α(n))'),
      api('unite(a, b)', '将较小的树并入较大的树，返回是否发生合并。', '均摊 O(α(n))'),
      api('find(a) == find(b)', '判断两个元素是否属于同一集合。', '均摊 O(α(n))'),
    ],
    code: `#include <cassert>
#include <numeric>
#include <utility>
#include <vector>

class DSU {
    std::vector<int> parent, size;
public:
    explicit DSU(int n) : parent(n), size(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (size[a] < size[b]) std::swap(a, b);
        parent[b] = a;
        size[a] += size[b];
        return true;
    }
};

int main() {
    DSU groups(4);
    groups.unite(0, 1);
    groups.unite(1, 2);
    assert(groups.find(0) == groups.find(2));
    assert(groups.find(0) != groups.find(3));
}`,
    pitfalls: ['只在两个根不同的情况下合并和调整计数。非根节点保存的 size 不代表当前集合大小。', 'α 是反阿克曼函数。均摊复杂度适用于一系列操作，普通并查集难以直接支持删除已有边。'],
    problems: [200, 128],
  },
  {
    id: 'trie', name: 'Trie', category: '特殊结构', kind: '自定义数据结构',
    summary: '按字符共享前缀路径，适合批量单词和前缀查询。',
    aliases: ['字典树', '前缀树', 'Trie Tree', 'prefix tree'],
    concept: '每条边代表一个字符，从根到一个节点的路径拼出一个前缀。节点单独记录该位置是否为完整单词的末尾。',
    scenarios: ['在一组英文小写单词中查询某个词或某个前缀。', '使用共享前缀减少批量查找过程中的重复比较。'],
    declaration: '// 使用下方自定义类，字符集为 a 至 z\nTrie words;',
    apis: [
      api('insert(word)', '沿字符路径补建节点并标记词尾。', '均摊 O(L)，L 为词长，固定字母表'),
      api('search(word)', '检查完整路径与词尾标记。', 'O(L)'),
      api('startsWith(prefix)', '检查前缀路径是否存在。', 'O(L)'),
    ],
    code: `#include <array>
#include <cassert>
#include <string>
#include <vector>

// 输入只含小写英文字母。根节点编号为 0。
class Trie {
    struct Node {
        std::array<int, 26> next{};
        bool terminal = false;
    };
    std::vector<Node> nodes{Node{}};
    int walk(const std::string& word) const {
        int u = 0;
        for (char c : word) {
            u = nodes[u].next[c - 'a'];
            if (u == 0) return -1;
        }
        return u;
    }
public:
    void insert(const std::string& word) {
        int u = 0;
        for (char c : word) {
            int i = c - 'a';
            if (nodes[u].next[i] == 0) {
                int child = static_cast<int>(nodes.size());
                nodes.emplace_back();
                nodes[u].next[i] = child;
            }
            u = nodes[u].next[i];
        }
        nodes[u].terminal = true;
    }
    bool search(const std::string& s) const {
        int u = walk(s);
        return u != -1 && nodes[u].terminal;
    }
    bool startsWith(const std::string& s) const { return walk(s) != -1; }
};

int main() {
    Trie words;
    words.insert("apple");
    assert(words.search("apple") && !words.search("app"));
    assert(words.startsWith("app"));
}`,
    pitfalls: ['经过某个节点表示前缀存在，只有 terminal 为真时该完整单词才存在。', '字符集超过 a 至 z 时应更换字符映射。用 vector 存节点时保存节点编号可避免扩容后引用悬空。'],
    problems: [208],
  },
  {
    id: 'monotonic-stack', name: '单调栈', category: '特殊结构', kind: '算法技巧',
    summary: '维护单调的候选序列，在线性时间内定位相邻更大或更小元素。',
    aliases: ['单调递增栈', '单调递减栈', 'monotonic stack', '下一个更大元素'],
    concept: '在普通栈上约定入栈和弹栈规则，并保留仍有可能成为答案的下标。每个下标最多入栈一次、出栈一次。',
    scenarios: ['为每一天找到右侧第一个严格更高的温度。', '为柱状图中的柱子定位左右边界，计算可扩展面积。'],
    declaration: 'std::stack<int> indices;  // 保存尚未找到答案的下标',
    apis: [
      api('indices.top()', '查看最近加入的待解决下标。', 'O(1)'),
      api('按条件连续 pop()', '当前值首次满足旧下标条件时记录答案并弹出。', '单次扫描一步最坏 O(n)，总计 O(n)'),
      api('indices.push(i)', '将当前下标加入候选。', 'O(1)，默认底层容器'),
    ],
    code: `#include <cassert>
#include <stack>
#include <vector>

std::vector<int> dailyTemperatures(const std::vector<int>& t) {
    std::vector<int> wait(t.size());
    std::stack<int> pending;
    for (int i = 0; i < static_cast<int>(t.size()); ++i) {
        while (!pending.empty() && t[i] > t[pending.top()]) {
            int old = pending.top();
            pending.pop();
            wait[old] = i - old;
        }
        pending.push(i);
    }
    return wait;
}

int main() {
    assert((dailyTemperatures({73, 73, 75, 70}) ==
            std::vector<int>{2, 1, 0, 0}));
}`,
    pitfalls: ['求严格更高温度时，相等的温度不能作为答案。', '距离或区间宽度需要下标，仅保存数值会丢失位置信息。'],
    problems: [739, 84, 42],
  },
  {
    id: 'monotonic-queue', name: '单调队列', category: '特殊结构', kind: '算法技巧',
    summary: '利用双端队列按优先顺序保留滑动窗口内的候选下标。',
    aliases: ['单调双端队列', '滑动窗口最大值', 'monotonic queue', 'monotone deque'],
    concept: '求最大值时，队列中下标从首到尾递增，对应值递减。队首是窗口最优候选，队尾用来淘汰被新元素支配的旧候选。',
    scenarios: ['在线性时间内求每个定长窗口的最大值。', '将比较方向反转后，维护定长窗口的最小值。'],
    declaration: 'std::deque<int> candidates;  // 保存下标',
    apis: [
      api('q.pop_front()', '移除已离开窗口的队首下标。', '每次 O(1)'),
      api('q.pop_back()', '移除值不优于新元素且会更早过期的队尾。', '每次 O(1)，全部淘汰总计 O(n)'),
      api('q.push_back(i)', '将最新下标放到队尾。', '每次 O(1)'),
      api('nums[q.front()]', '访问窗口最大值。', 'O(1)'),
    ],
    code: `#include <cassert>
#include <deque>
#include <vector>

std::vector<int> windowMax(const std::vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (k <= 0 || k > n) return {};
    std::deque<int> q;
    std::vector<int> result;
    for (int i = 0; i < n; ++i) {
        while (!q.empty() && q.front() <= i - k) q.pop_front();
        while (!q.empty() && nums[q.back()] <= nums[i]) q.pop_back();
        q.push_back(i);
        if (i >= k - 1) result.push_back(nums[q.front()]);
    }
    return result;
}

int main() {
    assert((windowMax({1, 3, 3, -1, 5}, 3) == std::vector<int>{3, 3, 5}));
}`,
    pitfalls: ['窗口左端点是 i − k + 1，过期条件是下标 ≤ i − k。', '用于比较元素大小时取 nums[q.back()]。q.back() 本身表示下标。'],
    problems: [239],
  },
]

import type { Algorithm } from './types'

export const algorithms: Algorithm[] = [
  {
    id: 'two-pointers',
    name: '双指针',
    category: '数组与字符串',
    summary: '维护两个位置，每一步根据当前位置的信息排除一批候选解。',
    aliases: ['two pointers', '对撞指针', '快慢指针', '左右指针'],
    scenarios: ['有序数组中寻找满足条件的数对', '原地移动元素', '从两端向内寻找最大容积'],
    steps: [
      '以盛水容器为例，左、右指针先指向数组两端。',
      '用较短边的高度乘以两指针的距离，更新最大面积。',
      '固定较短边时，向内移动另一端只会缩短宽度，容积无法增加。因此跳过较短边，两边等高时任移一边。',
    ],
    code: `#include <algorithm>
#include <vector>

long long maxArea(const std::vector<int>& height) {
    int left = 0;
    int right = static_cast<int>(height.size()) - 1;
    long long best = 0;
    while (left < right) {
        int shorter = std::min(height[left], height[right]);
        best = std::max(best, 1LL * shorter * (right - left));
        if (height[left] <= height[right]) {
            ++left;
        } else {
            --right;
        }
    }
    return best;
}`,
    time: 'O(n)，每步缩小一次区间。',
    space: 'O(1) 额外空间。',
    problems: [11, 15, 42, 283, 141, 142],
    structures: ['vector'],
  },
  {
    id: 'sliding-window',
    name: '滑动窗口',
    category: '数组与字符串',
    summary: '沿序列移动一段连续区间，增量维护窗口内的计数或约束。',
    aliases: ['sliding window', '可变窗口', '定长窗口', '无重复子串'],
    scenarios: ['最长无重复子串', '定长子串的字符频次匹配', '包含所有目标字符的最短窗口'],
    steps: [
      '以最长无重复子串为例，用数组记录每个字节上一次出现位置的后一位，初值为 0。',
      '右端每读入一个字节，将左端推进到上次重复位置之后。取较大值以保证左端从不回退。',
      '记录当前字节位置，更新闭区间 [left, right] 的长度。',
    ],
    code: `#include <algorithm>
#include <array>
#include <climits>
#include <cstddef>
#include <string>

// 按字节计算长度，适用于题目的 ASCII 字符串。
std::size_t longestUnique(const std::string& s) {
    std::array<std::size_t, UCHAR_MAX + 1> nextLeft{};
    std::size_t left = 0, best = 0;
    for (std::size_t right = 0; right < s.size(); ++right) {
        auto ch = static_cast<unsigned char>(s[right]);
        left = std::max(left, nextLeft[ch]);
        nextLeft[ch] = right + 1;
        best = std::max(best, right - left + 1);
    }
    return best;
}`,
    time: 'O(n + Σ)，n 为字节数，Σ 为字节字符集大小。',
    space: 'O(Σ)，在固定字符集下为 O(1)。',
    problems: [3, 438, 76, 239],
    structures: ['string', 'unordered_map', 'deque'],
  },
  {
    id: 'binary-search',
    name: '二分查找',
    category: '有序查找',
    summary: '利用判定条件的单调性，每次排除约一半的候选位置。',
    aliases: ['binary search', 'lower_bound', 'upper_bound', '左闭右开', '折半查找'],
    scenarios: ['有序数组的插入位置', '查找某个值第一次或最后一次出现的位置', '在单调可行域中寻找边界'],
    steps: [
      '对非递减数组查找第一个大于等于 target 的位置，初始区间为 [0, n)。',
      '若 nums[mid] 小于目标，答案一定在 mid 右侧。否则保留 mid 作为右边界。',
      '当 left 等于 right 时返回 left。若元素都小于目标，结果为 n。',
    ],
    code: `#include <cstddef>
#include <vector>

std::size_t lowerBound(const std::vector<int>& nums, int target) {
    std::size_t left = 0, right = nums.size();
    while (left < right) {
        std::size_t mid = left + (right - left) / 2;
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return left;
}`,
    time: 'O(log n) 次比较。',
    space: 'O(1) 额外空间。',
    problems: [35, 34, 74, 33, 153, 4],
    structures: ['vector'],
  },
  {
    id: 'prefix-sum',
    name: '前缀和',
    category: '数组与字符串',
    summary: '将连续区间的和写成两个前缀和之差，再用已有前缀快速查询。',
    aliases: ['prefix sum', '累加和', '区间和', '前缀和计数'],
    scenarios: ['统计和为 k 的连续子数组', '多次查询静态区间和', '沿树路径统计满足条件的区间'],
    steps: [
      '定义前 i 个元素之和为 prefix，初始空前缀 0 已出现一次。',
      '当前前缀为 prefix，查找此前等于 prefix - k 的前缀个数。每个这样的前缀对应一个以当前位置结尾的解。',
      '先将查询结果加入答案，再记录当前前缀，避免在 k 为 0 时计入空区间。',
    ],
    code: `#include <unordered_map>
#include <vector>

long long countSubarrays(const std::vector<int>& nums, int k) {
    std::unordered_map<long long, long long> count{{0, 1}};
    long long prefix = 0, answer = 0;
    for (int value : nums) {
        prefix += value;
        auto it = count.find(prefix - k);
        if (it != count.end()) answer += it->second;
        ++count[prefix];
    }
    return answer;
}`,
    time: '平均 O(n)，哈希冲突严重时最坏 O(n²)。',
    space: 'O(n)，最多记录 n + 1 种前缀和。',
    problems: [560, 437],
    structures: ['vector', 'unordered_map'],
  },
  {
    id: 'hashing',
    name: '哈希',
    category: '查找与映射',
    summary: '将已处理元素映射为可查询的键，把枚举配对转化为一次查表。',
    aliases: ['hash', 'hash table', '散列表', '哈希表', '字典', '补数'],
    scenarios: ['按补数寻找两个不同下标', '按特征对字符串分组', '快速判断一个值是否出现过'],
    steps: [
      '以两数之和为例，建立“已见数值 → 下标”的映射。',
      '先查询 target - nums[i]。若存在，两个下标一定不同。',
      '查询未命中时再记录当前元素，继续扫描。',
    ],
    code: `#include <unordered_map>
#include <vector>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<long long, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        long long needed = static_cast<long long>(target) - nums[i];
        auto it = seen.find(needed);
        if (it != seen.end()) return {it->second, i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    time: '平均 O(n)，单次哈希操作最坏 O(n)，全程最坏 O(n²)。',
    space: 'O(n) 额外空间。',
    problems: [1, 49, 128, 560, 146],
    structures: ['unordered_map', 'unordered_set'],
  },
  {
    id: 'sorting',
    name: '排序',
    category: '有序查找',
    summary: '先按适当的键整理顺序，再在线性扫描中处理相邻关系。',
    aliases: ['sort', 'std::sort', '排序扫描', '区间排序', '归并'],
    scenarios: ['合并有交集的闭区间', '排序后用双指针去重', '按键组织同一类元素'],
    steps: [
      '以合并区间为例，按左端点升序排列区间。相同左端点可按右端点升序排列。',
      '若新区间左端点大于结果尾区间的右端点，追加一个区间。',
      '否则两者相交，用较大的右端点更新尾区间。闭区间端点相等时也需要合并。',
    ],
    code: `#include <algorithm>
#include <array>
#include <vector>

using Interval = std::array<int, 2>;

std::vector<Interval> mergeIntervals(std::vector<Interval> intervals) {
    std::sort(intervals.begin(), intervals.end());
    std::vector<Interval> merged;
    for (const auto& interval : intervals) {
        if (merged.empty() || merged.back()[1] < interval[0]) {
            merged.push_back(interval);
        } else {
            merged.back()[1] = std::max(merged.back()[1], interval[1]);
        }
    }
    return merged;
}`,
    time: 'O(n log n) 次比较，合并扫描 O(n)。',
    space: '按值传入的区间副本 O(n)，输出最坏 O(n)。std::sort 的内部用量取决于实现。',
    problems: [56, 15, 49, 75, 148],
    structures: ['vector'],
  },
  {
    id: 'dfs',
    name: '深度优先搜索 DFS',
    category: '树与图',
    summary: '沿一条分支深入到底，再回到上一个分叉点处理其余分支。',
    aliases: ['depth first search', 'DFS', '深搜', '递归', '后序遍历'],
    scenarios: ['汇总二叉树的子树信息', '遍历网格连通块', '查找从起点可达的节点'],
    steps: [
      '以二叉树最大深度为例，递归函数返回以当前节点为根的子树深度。',
      '空指针代表空树，深度为 0。',
      '先求左、右子树深度，再返回二者的较大值加 1。一般图上需额外标记已访问节点。',
    ],
    code: `#include <algorithm>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int maxDepth(TreeNode* root) {
    if (root == nullptr) return 0;
    int left = maxDepth(root->left);
    int right = maxDepth(root->right);
    return 1 + std::max(left, right);
}`,
    time: 'O(n)，每个树节点访问一次。',
    space: 'O(h) 递归栈，h 为树高，退化成链时为 O(n)。',
    problems: [104, 543, 226, 101, 98, 200, 437, 124],
    structures: ['binary-tree', 'stack', 'graph'],
  },
  {
    id: 'bfs',
    name: '广度优先搜索 BFS',
    category: '树与图',
    summary: '用先进先出的队列，从起点逐层扩展到相邻节点。',
    aliases: ['breadth first search', 'BFS', '广搜', '层序遍历', '无权最短路'],
    scenarios: ['二叉树层序遍历', '无权图最少步数', '从多个起点同步向外扩散'],
    steps: [
      '以层序遍历为例，将非空根节点放入队列。',
      '记下当前队列长度，只取出这批节点，同时依次将其非空子节点加入队尾。',
      '保存本层结果，再处理下一层。在有环图上，入队时即标记已访问。',
    ],
    code: `#include <cstddef>
#include <queue>
#include <vector>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

std::vector<std::vector<int>> levelOrder(TreeNode* root) {
    std::vector<std::vector<int>> levels;
    if (!root) return levels;
    std::queue<TreeNode*> pending;
    pending.push(root);
    while (!pending.empty()) {
        levels.emplace_back();
        std::size_t count = pending.size();
        for (std::size_t i = 0; i < count; ++i) {
            TreeNode* node = pending.front();
            pending.pop();
            levels.back().push_back(node->val);
            if (node->left) pending.push(node->left);
            if (node->right) pending.push(node->right);
        }
    }
    return levels;
}`,
    time: 'O(n)，每个树节点入队、出队各一次。',
    space: '队列 O(w)，w 为树的最大层宽。返回结果 O(n)。',
    problems: [102, 199, 994, 200, 207],
    structures: ['queue', 'binary-tree', 'graph'],
  },
  {
    id: 'backtracking',
    name: '回溯',
    category: '搜索与枚举',
    summary: '构造部分解，递归尝试后续选择，并在返回时撤销本次选择。',
    aliases: ['backtracking', '组合', '排列', '子集', '剪枝'],
    scenarios: ['枚举互异元素的子集', '生成全排列或合法括号', '在约束条件下搜索可行解'],
    steps: [
      '以子集枚举为例，用 path 记录已选元素，用 start 限定本层候选起点。',
      '每次进入递归，都将当前 path 的副本放入结果，空集也会被记录。',
      '选第 i 个元素后从 i + 1 继续搜索，返回时弹出该元素，再试下一个候选。',
    ],
    code: `#include <cstddef>
#include <vector>

std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
    std::vector<std::vector<int>> result;
    std::vector<int> path;
    auto visit = [&](auto&& self, std::size_t start) -> void {
        result.push_back(path);
        for (std::size_t i = start; i < nums.size(); ++i) {
            path.push_back(nums[i]);
            self(self, i + 1);
            path.pop_back();
        }
    };
    visit(visit, 0);
    return result;
}`,
    time: 'O(n × 2ⁿ)，包含复制全部子集的开销。',
    space: '路径与递归栈 O(n)，保存全部结果 O(n × 2ⁿ)。',
    problems: [78, 46, 17, 39, 22, 79, 131, 51],
    structures: ['vector', 'string'],
  },
  {
    id: 'dp',
    name: '动态规划',
    category: '状态与决策',
    summary: '将问题拆成有重叠的子问题，明确状态与依赖顺序，复用已计算的结果。',
    aliases: ['DP', 'dynamic programming', '状态转移', '滚动数组', '最优子结构'],
    scenarios: ['带相邻选择限制的最大收益', '路径方案计数', '序列匹配与背包问题'],
    steps: [
      '以打家劫舍为例，设 dp[i] 为前 i 间房所能获得的最大金额，空前缀收益为 0。',
      '第一间可从零收益起步。从第二间起，跳过当前房间时沿用 dp[i - 1]，选它时将当前金额加到 dp[i - 2] 上。',
      '只依赖最近两个状态，用两个变量滚动保存。先计算新值，再更新旧值。',
    ],
    code: `#include <algorithm>
#include <vector>

long long rob(const std::vector<int>& nums) {
    long long twoBack = 0, oneBack = 0;
    for (int amount : nums) {
        long long best = std::max(oneBack, twoBack + amount);
        twoBack = oneBack;
        oneBack = best;
    }
    return oneBack;
}`,
    time: 'O(n)，每间房计算一次转移。',
    space: 'O(1) 额外空间。',
    problems: [198, 70, 322, 279, 139, 300, 416, 1143, 72],
    structures: ['vector'],
  },
  {
    id: 'greedy',
    name: '贪心',
    category: '状态与决策',
    summary: '证明一个局部选择足以保留最优解后，用少量状态推进。',
    aliases: ['greedy', '贪心策略', '可达边界', '最远可达'],
    scenarios: ['跳跃游戏的可达性', '最少跳跃次数的分层边界', '按最后出现位置划分字符串'],
    steps: [
      '以跳跃游戏为例，用 farthest 表示从已扫描且可达的位置能覆盖的最远下标。',
      '若 i 超过 farthest，则已扫描位置均无法跨过缺口。否则用 i + nums[i] 更新边界。',
      '一旦边界覆盖终点即可成功。示例约定空数组没有可达终点。',
    ],
    code: `#include <algorithm>
#include <vector>

bool canJump(const std::vector<int>& nums) {
    if (nums.empty()) return false;
    int last = static_cast<int>(nums.size()) - 1;
    long long farthest = 0;
    for (int i = 0; i <= last; ++i) {
        if (i > farthest) return false;
        farthest = std::max(farthest, 1LL * i + nums[i]);
        if (farthest >= last) return true;
    }
    return false;
}`,
    time: 'O(n)，最多扫描数组一次。',
    space: 'O(1) 额外空间。',
    problems: [55, 45, 121, 763],
    structures: ['vector'],
  },
  {
    id: 'monotonic-stack',
    name: '单调栈',
    category: '单调结构',
    summary: '栈内保留尚待匹配的候选下标，借助单调性找到相邻的更大或更小元素。',
    aliases: ['monotonic stack', '单调递减栈', '下一个更大元素', '每日温度'],
    scenarios: ['寻找右侧第一个严格更大值', '确定矩形可延伸的边界', '求凹槽可容纳的雨水'],
    steps: [
      '以每日温度为例，栈中保存尚未等到升温的下标，温度从栈底到栈顶非递增。',
      '当前温度严格高于栈顶时，栈顶遇到了首个更暖日，写入下标差并弹栈。',
      '将今天的下标入栈。最终留在栈中的日子维持结果 0。',
    ],
    code: `#include <stack>
#include <vector>

std::vector<int> dailyTemperatures(const std::vector<int>& temps) {
    std::vector<int> wait(temps.size(), 0);
    std::stack<int> pending;
    for (int i = 0; i < static_cast<int>(temps.size()); ++i) {
        while (!pending.empty() && temps[pending.top()] < temps[i]) {
            int day = pending.top();
            pending.pop();
            wait[day] = i - day;
        }
        pending.push(i);
    }
    return wait;
}`,
    time: 'O(n)，每个下标最多入栈、出栈各一次。',
    space: '栈 O(n)，结果数组 O(n)。',
    problems: [739, 84, 42],
    structures: ['stack', 'vector', 'monotonic-stack'],
  },
  {
    id: 'monotonic-queue',
    name: '单调队列',
    category: '单调结构',
    summary: '在双端队列中淘汰已过期或被更优元素支配的候选，持续读取窗口最值。',
    aliases: ['monotonic queue', 'monotonic deque', '单调双端队列', '滑动窗口最大值'],
    scenarios: ['等长滑动窗口最大值', '按到达顺序过期的区间最值'],
    steps: [
      '用 deque 保存下标，队头下标若早于窗口左端则弹出。',
      '从队尾移除值小于等于当前值的下标。当前元素更晚过期，可以取代这些候选。',
      '追加当前下标。当窗口长度达到 k，队头下标对应当前最大值。',
    ],
    code: `#include <deque>
#include <vector>

std::vector<int> windowMaximum(const std::vector<int>& nums, int k) {
    std::vector<int> result;
    int n = static_cast<int>(nums.size());
    if (k <= 0 || k > n) return result;
    std::deque<int> candidates;
    for (int i = 0; i < n; ++i) {
        int left = i - k + 1;
        while (!candidates.empty() && candidates.front() < left)
            candidates.pop_front();
        while (!candidates.empty() && nums[candidates.back()] <= nums[i])
            candidates.pop_back();
        candidates.push_back(i);
        if (left >= 0) result.push_back(nums[candidates.front()]);
    }
    return result;
}`,
    time: 'O(n)，每个下标最多进队、出队各一次。',
    space: '队列 O(k)，有效窗口的输出 O(n − k + 1)。',
    problems: [239],
    structures: ['deque', 'vector', 'monotonic-queue'],
  },
  {
    id: 'topological-sort',
    name: '拓扑排序',
    category: '树与图',
    summary: '依次移除入度为零的顶点，得到满足全部有向依赖的处理顺序。',
    aliases: ['topological sort', 'Kahn', '入度', '有向无环图', 'DAG', '课程表'],
    scenarios: ['检查课程先修条件有无循环', '按先后依赖安排任务'],
    steps: [
      '对每条 [课程, 先修课] 建立从先修课到课程的有向边，同时增加课程的入度。',
      '把全部零入度顶点入队。每处理一个顶点，就将其所有后继的入度减一。',
      '入度刚降为零的后继可以入队。当处理数等于总顶点数时，所有课程均可完成。',
    ],
    code: `#include <queue>
#include <vector>

bool canFinish(int courses, const std::vector<std::vector<int>>& pairs) {
    std::vector<std::vector<int>> next(courses);
    std::vector<int> indegree(courses, 0);
    for (const auto& p : pairs) {
        next[p[1]].push_back(p[0]);
        ++indegree[p[0]];
    }
    std::queue<int> ready;
    for (int i = 0; i < courses; ++i)
        if (indegree[i] == 0) ready.push(i);

    int processed = 0;
    while (!ready.empty()) {
        int u = ready.front();
        ready.pop();
        ++processed;
        for (int v : next[u])
            if (--indegree[v] == 0) ready.push(v);
    }
    return processed == courses;
}`,
    time: 'O(V + E)，V 为课程数，E 为先修关系数。',
    space: 'O(V + E)，含邻接表、入度数组和队列。',
    problems: [207],
    structures: ['graph', 'queue', 'vector'],
  },
  {
    id: 'dsu',
    name: '并查集',
    category: '树与图',
    summary: '用代表元标识不相交的集合，在连接新边时合并集合并维护连通性。',
    aliases: ['union find', 'disjoint set union', 'DSU', '路径压缩', '按大小合并', '连通分量'],
    scenarios: ['网格中合并相邻陆地', '统计无向图连通分量', '判断两个元素是否连通'],
    steps: [
      '给 n 个编号分别建立单元素集合，parent[i] 指向自己。find 沿父指针查找代表元，并压缩路径。',
      '合并前比较两个代表元。若不同，把较小的集合接到较大集合下，并返回此次合并成功。',
      '用于岛屿数量时，先数出陆地格数。扫描每块陆地，仅与上方和左方的陆地合并，每成功一次就将计数减一。',
    ],
    code: `#include <numeric>
#include <utility>
#include <vector>

class DSU {
    std::vector<int> parent, size;
public:
    explicit DSU(int n) : parent(n), size(n, 1) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        while (x != parent[x]) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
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
};`,
    time: '初始化 O(n)，路径压缩与按大小合并同时使用时，find 和 unite 均摊 O(α(n))，α 为反阿克曼函数。',
    space: 'O(n)，保存父节点和集合大小。',
    problems: [200, 128],
    structures: ['dsu', 'vector'],
  },
]

import type { Problem } from './types';

// 题号、题名、难度和分组来源于 https://leetcode.cn/studyplan/top-100-liked/
// STL 和算法列包含常用解法及替代解法，可以独立用于交叉检索。
export const problems: Problem[] = [
  // 哈希
  {
    id: 1, name: "两数之和", category: "哈希", difficulty: "简单",
    structures: ["数组", "哈希表"], stl: ["vector", "unordered_map"],
    algorithms: ["hashing"], techniques: ["补数查找"],
    slug: "two-sum",
  },
  {
    id: 49, name: "字母异位词分组", category: "哈希", difficulty: "中等",
    structures: ["字符串", "数组", "哈希表"], stl: ["string", "vector", "unordered_map"],
    algorithms: ["hashing", "sorting"], techniques: ["规范化分组键"],
    slug: "group-anagrams",
  },
  {
    id: 128, name: "最长连续序列", category: "哈希", difficulty: "中等",
    structures: ["数组", "哈希集合", "并查集"], stl: ["vector", "unordered_set"],
    algorithms: ["hashing", "dsu"], techniques: ["从连续段起点扩展"],
    slug: "longest-consecutive-sequence",
  },

  // 双指针
  {
    id: 283, name: "移动零", category: "双指针", difficulty: "简单",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers"], techniques: ["原地覆盖"],
    slug: "move-zeroes",
  },
  {
    id: 11, name: "盛最多水的容器", category: "双指针", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers", "greedy"], techniques: ["对向双指针"],
    slug: "container-with-most-water",
  },
  {
    id: 15, name: "三数之和", category: "双指针", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["sorting", "two-pointers"], techniques: ["排序去重"],
    slug: "3sum",
  },
  {
    id: 42, name: "接雨水", category: "双指针", difficulty: "困难",
    structures: ["数组", "栈"], stl: ["vector", "stack"],
    algorithms: ["two-pointers", "monotonic-stack", "dp"], techniques: ["维护左右最高边界"],
    slug: "trapping-rain-water",
  },

  // 滑动窗口
  {
    id: 3, name: "无重复字符的最长子串", category: "滑动窗口", difficulty: "中等",
    structures: ["字符串", "哈希表"], stl: ["string", "unordered_map"],
    algorithms: ["sliding-window", "hashing"], techniques: ["维护窗口内字符位置"],
    slug: "longest-substring-without-repeating-characters",
  },
  {
    id: 438, name: "找到字符串中所有字母异位词", category: "滑动窗口", difficulty: "中等",
    structures: ["字符串", "频次数组"], stl: ["string", "vector"],
    algorithms: ["sliding-window"], techniques: ["定长窗口", "频次比较"],
    slug: "find-all-anagrams-in-a-string",
  },

  // 子串
  {
    id: 560, name: "和为 K 的子数组", category: "子串", difficulty: "中等",
    structures: ["数组", "哈希表"], stl: ["vector", "unordered_map"],
    algorithms: ["prefix-sum", "hashing"], techniques: ["前缀和计数"],
    slug: "subarray-sum-equals-k",
  },
  {
    id: 239, name: "滑动窗口最大值", category: "子串", difficulty: "困难",
    structures: ["数组", "双端队列", "堆"], stl: ["vector", "deque", "priority_queue"],
    algorithms: ["monotonic-queue", "sliding-window"], techniques: ["存储下标"],
    slug: "sliding-window-maximum",
  },
  {
    id: 76, name: "最小覆盖子串", category: "子串", difficulty: "困难",
    structures: ["字符串", "哈希表"], stl: ["string", "unordered_map"],
    algorithms: ["sliding-window", "hashing"], techniques: ["维护字符缺口"],
    slug: "minimum-window-substring",
  },

  // 普通数组
  {
    id: 53, name: "最大子数组和", category: "普通数组", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["以当前位置结尾的最优解"],
    slug: "maximum-subarray",
  },
  {
    id: 56, name: "合并区间", category: "普通数组", difficulty: "中等",
    structures: ["数组", "区间集"], stl: ["vector"],
    algorithms: ["sorting"], techniques: ["合并重叠区间"],
    slug: "merge-intervals",
  },
  {
    id: 189, name: "轮转数组", category: "普通数组", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers"], techniques: ["三次反转"],
    slug: "rotate-array",
  },
  {
    id: 238, name: "除了自身以外数组的乘积", category: "普通数组", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: [], techniques: ["前缀积与后缀积"],
    slug: "product-of-array-except-self",
  },
  {
    id: 41, name: "缺失的第一个正数", category: "普通数组", difficulty: "困难",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["hashing"], techniques: ["原地哈希", "下标归位"],
    slug: "first-missing-positive",
  },

  // 矩阵
  {
    id: 73, name: "矩阵置零", category: "矩阵", difficulty: "中等",
    structures: ["矩阵", "数组"], stl: ["vector"],
    algorithms: [], techniques: ["首行首列标记"],
    slug: "set-matrix-zeroes",
  },
  {
    id: 54, name: "螺旋矩阵", category: "矩阵", difficulty: "中等",
    structures: ["矩阵", "数组"], stl: ["vector"],
    algorithms: [], techniques: ["边界收缩", "模拟"],
    slug: "spiral-matrix",
  },
  {
    id: 48, name: "旋转图像", category: "矩阵", difficulty: "中等",
    structures: ["矩阵", "数组"], stl: ["vector"],
    algorithms: [], techniques: ["转置与翻转"],
    slug: "rotate-image",
  },
  {
    id: 240, name: "搜索二维矩阵 II", category: "矩阵", difficulty: "中等",
    structures: ["矩阵", "数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["阶梯搜索", "逐行二分"],
    slug: "search-a-2d-matrix-ii",
  },

  // 链表
  {
    id: 160, name: "相交链表", category: "链表", difficulty: "简单",
    structures: ["链表", "哈希集合"], stl: ["unordered_set"],
    algorithms: ["two-pointers", "hashing"], techniques: ["双指针换头"],
    slug: "intersection-of-two-linked-lists",
  },
  {
    id: 206, name: "反转链表", category: "链表", difficulty: "简单",
    structures: ["链表"], stl: [],
    algorithms: [], techniques: ["迭代反转", "递归反转"],
    slug: "reverse-linked-list",
  },
  {
    id: 234, name: "回文链表", category: "链表", difficulty: "简单",
    structures: ["链表", "栈"], stl: ["stack"],
    algorithms: ["two-pointers"], techniques: ["快慢指针", "后半段反转"],
    slug: "palindrome-linked-list",
  },
  {
    id: 141, name: "环形链表", category: "链表", difficulty: "简单",
    structures: ["链表", "哈希集合"], stl: ["unordered_set"],
    algorithms: ["two-pointers", "hashing"], techniques: ["快慢指针"],
    slug: "linked-list-cycle",
  },
  {
    id: 142, name: "环形链表 II", category: "链表", difficulty: "中等",
    structures: ["链表", "哈希集合"], stl: ["unordered_set"],
    algorithms: ["two-pointers", "hashing"], techniques: ["快慢指针", "环入口定位"],
    slug: "linked-list-cycle-ii",
  },
  {
    id: 21, name: "合并两个有序链表", category: "链表", difficulty: "简单",
    structures: ["链表"], stl: [],
    algorithms: ["two-pointers"], techniques: ["有序归并", "哨兵节点"],
    slug: "merge-two-sorted-lists",
  },
  {
    id: 2, name: "两数相加", category: "链表", difficulty: "中等",
    structures: ["链表"], stl: [],
    algorithms: [], techniques: ["逐位相加", "进位模拟"],
    slug: "add-two-numbers",
  },
  {
    id: 19, name: "删除链表的倒数第 N 个结点", category: "链表", difficulty: "中等",
    structures: ["链表"], stl: [],
    algorithms: ["two-pointers"], techniques: ["固定间距", "哨兵节点"],
    slug: "remove-nth-node-from-end-of-list",
  },
  {
    id: 24, name: "两两交换链表中的节点", category: "链表", difficulty: "中等",
    structures: ["链表"], stl: [],
    algorithms: [], techniques: ["节点重连", "递归"],
    slug: "swap-nodes-in-pairs",
  },
  {
    id: 25, name: "K 个一组翻转链表", category: "链表", difficulty: "困难",
    structures: ["链表"], stl: [],
    algorithms: [], techniques: ["分段反转"],
    slug: "reverse-nodes-in-k-group",
  },
  {
    id: 138, name: "随机链表的复制", category: "链表", difficulty: "中等",
    structures: ["链表", "哈希表"], stl: ["unordered_map"],
    algorithms: ["hashing"], techniques: ["节点映射", "交织复制"],
    slug: "copy-list-with-random-pointer",
  },
  {
    id: 148, name: "排序链表", category: "链表", difficulty: "中等",
    structures: ["链表"], stl: [],
    algorithms: ["two-pointers", "sorting"], techniques: ["归并排序"],
    slug: "sort-list",
  },
  {
    id: 23, name: "合并 K 个升序链表", category: "链表", difficulty: "困难",
    structures: ["链表", "堆"], stl: ["priority_queue"],
    algorithms: ["sorting"], techniques: ["小顶堆", "多路归并"],
    slug: "merge-k-sorted-lists",
  },
  {
    id: 146, name: "LRU 缓存", category: "链表", difficulty: "中等",
    structures: ["双向链表", "哈希表"], stl: ["list", "unordered_map"],
    algorithms: ["hashing"], techniques: ["最近使用顺序", "链表节点移动"],
    slug: "lru-cache",
  },

  // 二叉树
  {
    id: 94, name: "二叉树的中序遍历", category: "二叉树", difficulty: "简单",
    structures: ["二叉树", "栈"], stl: ["stack", "vector"],
    algorithms: ["dfs"], techniques: ["中序遍历"],
    slug: "binary-tree-inorder-traversal",
  },
  {
    id: 104, name: "二叉树的最大深度", category: "二叉树", difficulty: "简单",
    structures: ["二叉树", "队列"], stl: ["queue"],
    algorithms: ["dfs", "bfs"], techniques: ["树高递推"],
    slug: "maximum-depth-of-binary-tree",
  },
  {
    id: 226, name: "翻转二叉树", category: "二叉树", difficulty: "简单",
    structures: ["二叉树", "队列"], stl: ["queue"],
    algorithms: ["dfs", "bfs"], techniques: ["交换子树"],
    slug: "invert-binary-tree",
  },
  {
    id: 101, name: "对称二叉树", category: "二叉树", difficulty: "简单",
    structures: ["二叉树", "队列"], stl: ["queue"],
    algorithms: ["dfs", "bfs"], techniques: ["镜像匹配"],
    slug: "symmetric-tree",
  },
  {
    id: 543, name: "二叉树的直径", category: "二叉树", difficulty: "简单",
    structures: ["二叉树"], stl: [],
    algorithms: ["dfs"], techniques: ["后序遍历", "计算子树高度"],
    slug: "diameter-of-binary-tree",
  },
  {
    id: 102, name: "二叉树的层序遍历", category: "二叉树", difficulty: "中等",
    structures: ["二叉树", "队列"], stl: ["queue", "vector"],
    algorithms: ["bfs"], techniques: ["分层遍历"],
    slug: "binary-tree-level-order-traversal",
  },
  {
    id: 108, name: "将有序数组转换为二叉搜索树", category: "二叉树", difficulty: "简单",
    structures: ["数组", "二叉搜索树"], stl: ["vector"],
    algorithms: ["dfs"], techniques: ["分治", "中点构树"],
    slug: "convert-sorted-array-to-binary-search-tree",
  },
  {
    id: 98, name: "验证二叉搜索树", category: "二叉树", difficulty: "中等",
    structures: ["二叉搜索树", "栈"], stl: ["stack"],
    algorithms: ["dfs"], techniques: ["上下界约束", "中序遍历"],
    slug: "validate-binary-search-tree",
  },
  {
    id: 230, name: "二叉搜索树中第 K 小的元素", category: "二叉树", difficulty: "中等",
    structures: ["二叉搜索树", "栈"], stl: ["stack"],
    algorithms: ["dfs"], techniques: ["中序计数"],
    slug: "kth-smallest-element-in-a-bst",
  },
  {
    id: 199, name: "二叉树的右视图", category: "二叉树", difficulty: "中等",
    structures: ["二叉树", "队列"], stl: ["queue", "vector"],
    algorithms: ["bfs", "dfs"], techniques: ["取每层最右节点"],
    slug: "binary-tree-right-side-view",
  },
  {
    id: 114, name: "二叉树展开为链表", category: "二叉树", difficulty: "中等",
    structures: ["二叉树", "链表", "栈"], stl: ["stack"],
    algorithms: ["dfs"], techniques: ["先序遍历", "原地重连"],
    slug: "flatten-binary-tree-to-linked-list",
  },
  {
    id: 105, name: "从前序与中序遍历序列构造二叉树", category: "二叉树", difficulty: "中等",
    structures: ["二叉树", "数组", "哈希表"], stl: ["vector", "unordered_map"],
    algorithms: ["dfs", "hashing"], techniques: ["分治重建"],
    slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
  },
  {
    id: 437, name: "路径总和 III", category: "二叉树", difficulty: "中等",
    structures: ["二叉树", "哈希表"], stl: ["unordered_map"],
    algorithms: ["dfs", "prefix-sum", "hashing"], techniques: ["路径前缀和", "回溯撤销"],
    slug: "path-sum-iii",
  },
  {
    id: 236, name: "二叉树的最近公共祖先", category: "二叉树", difficulty: "中等",
    structures: ["二叉树"], stl: [],
    algorithms: ["dfs"], techniques: ["后序遍历"],
    slug: "lowest-common-ancestor-of-a-binary-tree",
  },
  {
    id: 124, name: "二叉树中的最大路径和", category: "二叉树", difficulty: "困难",
    structures: ["二叉树"], stl: [],
    algorithms: ["dfs", "dp"], techniques: ["树形动态规划", "最大向下贡献"],
    slug: "binary-tree-maximum-path-sum",
  },

  // 图论
  {
    id: 200, name: "岛屿数量", category: "图论", difficulty: "中等",
    structures: ["矩阵", "图", "并查集"], stl: ["vector", "queue"],
    algorithms: ["dfs", "bfs", "dsu"], techniques: ["连通分量"],
    slug: "number-of-islands",
  },
  {
    id: 994, name: "腐烂的橘子", category: "图论", difficulty: "中等",
    structures: ["矩阵", "图", "队列"], stl: ["vector", "queue"],
    algorithms: ["bfs"], techniques: ["多源广度优先搜索"],
    slug: "rotting-oranges",
  },
  {
    id: 207, name: "课程表", category: "图论", difficulty: "中等",
    structures: ["有向图", "邻接表", "队列"], stl: ["vector", "queue"],
    algorithms: ["topological-sort", "bfs", "dfs"], techniques: ["入度统计", "环检测"],
    slug: "course-schedule",
  },
  {
    id: 208, name: "实现 Trie (前缀树)", category: "图论", difficulty: "中等",
    structures: ["前缀树", "字符串"], stl: ["vector", "string"],
    algorithms: [], techniques: ["字典树", "插入与前缀查询"],
    slug: "implement-trie-prefix-tree",
  },

  // 回溯
  {
    id: 46, name: "全排列", category: "回溯", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["backtracking"], techniques: ["已选标记"],
    slug: "permutations",
  },
  {
    id: 78, name: "子集", category: "回溯", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["backtracking"], techniques: ["选与不选", "位掩码枚举"],
    slug: "subsets",
  },
  {
    id: 17, name: "电话号码的字母组合", category: "回溯", difficulty: "中等",
    structures: ["字符串", "数组"], stl: ["string", "vector"],
    algorithms: ["backtracking"], techniques: ["笛卡尔积"],
    slug: "letter-combinations-of-a-phone-number",
  },
  {
    id: 39, name: "组合总和", category: "回溯", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["backtracking", "sorting"], techniques: ["可重复选取", "剪枝"],
    slug: "combination-sum",
  },
  {
    id: 22, name: "括号生成", category: "回溯", difficulty: "中等",
    structures: ["字符串"], stl: ["string", "vector"],
    algorithms: ["backtracking", "dp"], techniques: ["合法前缀剪枝"],
    slug: "generate-parentheses",
  },
  {
    id: 79, name: "单词搜索", category: "回溯", difficulty: "中等",
    structures: ["矩阵", "字符串"], stl: ["vector", "string"],
    algorithms: ["dfs", "backtracking"], techniques: ["路径标记与恢复"],
    slug: "word-search",
  },
  {
    id: 131, name: "分割回文串", category: "回溯", difficulty: "中等",
    structures: ["字符串", "二维数组"], stl: ["string", "vector"],
    algorithms: ["backtracking", "dp"], techniques: ["回文预处理"],
    slug: "palindrome-partitioning",
  },
  {
    id: 51, name: "N 皇后", category: "回溯", difficulty: "困难",
    structures: ["数组", "字符串"], stl: ["vector", "string"],
    algorithms: ["backtracking"], techniques: ["列与对角线剪枝"],
    slug: "n-queens",
  },

  // 二分查找
  {
    id: 35, name: "搜索插入位置", category: "二分查找", difficulty: "简单",
    structures: ["有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["下界查找"],
    slug: "search-insert-position",
  },
  {
    id: 74, name: "搜索二维矩阵", category: "二分查找", difficulty: "中等",
    structures: ["矩阵", "有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["展平索引"],
    slug: "search-a-2d-matrix",
  },
  {
    id: 34, name: "在排序数组中查找元素的第一个和最后一个位置", category: "二分查找", difficulty: "中等",
    structures: ["有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["左右边界"],
    slug: "find-first-and-last-position-of-element-in-sorted-array",
  },
  {
    id: 33, name: "搜索旋转排序数组", category: "二分查找", difficulty: "中等",
    structures: ["旋转有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["识别有序半区"],
    slug: "search-in-rotated-sorted-array",
  },
  {
    id: 153, name: "寻找旋转排序数组中的最小值", category: "二分查找", difficulty: "中等",
    structures: ["旋转有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["比较右端点"],
    slug: "find-minimum-in-rotated-sorted-array",
  },
  {
    id: 4, name: "寻找两个正序数组的中位数", category: "二分查找", difficulty: "困难",
    structures: ["有序数组"], stl: ["vector"],
    algorithms: ["binary-search"], techniques: ["二分划分"],
    slug: "median-of-two-sorted-arrays",
  },

  // 栈
  {
    id: 20, name: "有效的括号", category: "栈", difficulty: "简单",
    structures: ["栈", "字符串"], stl: ["stack", "string"],
    algorithms: [], techniques: ["括号匹配"],
    slug: "valid-parentheses",
  },
  {
    id: 155, name: "最小栈", category: "栈", difficulty: "中等",
    structures: ["栈"], stl: ["stack"],
    algorithms: [], techniques: ["辅助最小栈"],
    slug: "min-stack",
  },
  {
    id: 394, name: "字符串解码", category: "栈", difficulty: "中等",
    structures: ["栈", "字符串"], stl: ["stack", "string"],
    algorithms: [], techniques: ["嵌套展开", "递归解析"],
    slug: "decode-string",
  },
  {
    id: 739, name: "每日温度", category: "栈", difficulty: "中等",
    structures: ["数组", "栈"], stl: ["vector", "stack"],
    algorithms: ["monotonic-stack"], techniques: ["下一个更大元素"],
    slug: "daily-temperatures",
  },
  {
    id: 84, name: "柱状图中最大的矩形", category: "栈", difficulty: "困难",
    structures: ["数组", "栈"], stl: ["vector", "stack"],
    algorithms: ["monotonic-stack"], techniques: ["寻找左右更小边界"],
    slug: "largest-rectangle-in-histogram",
  },

  // 堆
  {
    id: 215, name: "数组中的第K个最大元素", category: "堆", difficulty: "中等",
    structures: ["数组", "堆"], stl: ["vector", "priority_queue"],
    algorithms: ["sorting"], techniques: ["小顶堆", "快速选择"],
    slug: "kth-largest-element-in-an-array",
  },
  {
    id: 347, name: "前 K 个高频元素", category: "堆", difficulty: "中等",
    structures: ["数组", "哈希表", "堆"], stl: ["vector", "unordered_map", "priority_queue"],
    algorithms: ["hashing", "sorting"], techniques: ["频次统计", "小顶堆", "桶排序"],
    slug: "top-k-frequent-elements",
  },
  {
    id: 295, name: "数据流的中位数", category: "堆", difficulty: "困难",
    structures: ["堆"], stl: ["priority_queue"],
    algorithms: [], techniques: ["对顶堆", "小顶堆", "大顶堆"],
    slug: "find-median-from-data-stream",
  },

  // 贪心
  {
    id: 121, name: "买卖股票的最佳时机", category: "贪心", difficulty: "简单",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["greedy", "dp"], techniques: ["维护历史最低价"],
    slug: "best-time-to-buy-and-sell-stock",
  },
  {
    id: 55, name: "跳跃游戏", category: "贪心", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["greedy", "dp"], techniques: ["最远可达位置"],
    slug: "jump-game",
  },
  {
    id: 45, name: "跳跃游戏 II", category: "贪心", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["greedy", "dp"], techniques: ["按跳跃次数扩展边界"],
    slug: "jump-game-ii",
  },
  {
    id: 763, name: "划分字母区间", category: "贪心", difficulty: "中等",
    structures: ["字符串", "哈希表"], stl: ["string", "unordered_map"],
    algorithms: ["greedy", "two-pointers"], techniques: ["最后出现位置"],
    slug: "partition-labels",
  },

  // 动态规划
  {
    id: 70, name: "爬楼梯", category: "动态规划", difficulty: "简单",
    structures: ["数列"], stl: [],
    algorithms: ["dp"], techniques: ["滚动递推"],
    slug: "climbing-stairs",
  },
  {
    id: 118, name: "杨辉三角", category: "动态规划", difficulty: "简单",
    structures: ["二维数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["逐行递推"],
    slug: "pascals-triangle",
  },
  {
    id: 198, name: "打家劫舍", category: "动态规划", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["选与不选"],
    slug: "house-robber",
  },
  {
    id: 279, name: "完全平方数", category: "动态规划", difficulty: "中等",
    structures: ["数组", "队列"], stl: ["vector", "queue"],
    algorithms: ["dp", "bfs"], techniques: ["完全背包"],
    slug: "perfect-squares",
  },
  {
    id: 322, name: "零钱兑换", category: "动态规划", difficulty: "中等",
    structures: ["数组", "队列"], stl: ["vector", "queue"],
    algorithms: ["dp", "bfs"], techniques: ["完全背包"],
    slug: "coin-change",
  },
  {
    id: 139, name: "单词拆分", category: "动态规划", difficulty: "中等",
    structures: ["字符串", "哈希集合", "前缀树"], stl: ["string", "vector", "unordered_set"],
    algorithms: ["dp", "hashing"], techniques: ["前缀可达性"],
    slug: "word-break",
  },
  {
    id: 300, name: "最长递增子序列", category: "动态规划", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["dp", "greedy", "binary-search"], techniques: ["最小结尾数组"],
    slug: "longest-increasing-subsequence",
  },
  {
    id: 152, name: "乘积最大子数组", category: "动态规划", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["同时维护最大积和最小积"],
    slug: "maximum-product-subarray",
  },
  {
    id: 416, name: "分割等和子集", category: "动态规划", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["零一背包"],
    slug: "partition-equal-subset-sum",
  },
  {
    id: 32, name: "最长有效括号", category: "动态规划", difficulty: "困难",
    structures: ["字符串", "栈"], stl: ["string", "vector", "stack"],
    algorithms: ["dp"], techniques: ["下标栈", "边界匹配"],
    slug: "longest-valid-parentheses",
  },

  // 多维动态规划
  {
    id: 62, name: "不同路径", category: "多维动态规划", difficulty: "中等",
    structures: ["网格", "数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["网格递推"],
    slug: "unique-paths",
  },
  {
    id: 64, name: "最小路径和", category: "多维动态规划", difficulty: "中等",
    structures: ["矩阵", "数组"], stl: ["vector"],
    algorithms: ["dp"], techniques: ["最短路径递推"],
    slug: "minimum-path-sum",
  },
  {
    id: 5, name: "最长回文子串", category: "多维动态规划", difficulty: "中等",
    structures: ["字符串", "二维数组"], stl: ["string", "vector"],
    algorithms: ["two-pointers", "dp"], techniques: ["中心扩展"],
    slug: "longest-palindromic-substring",
  },
  {
    id: 1143, name: "最长公共子序列", category: "多维动态规划", difficulty: "中等",
    structures: ["字符串", "二维数组"], stl: ["string", "vector"],
    algorithms: ["dp"], techniques: ["双序列递推"],
    slug: "longest-common-subsequence",
  },
  {
    id: 72, name: "编辑距离", category: "多维动态规划", difficulty: "中等",
    structures: ["字符串", "二维数组"], stl: ["string", "vector"],
    algorithms: ["dp"], techniques: ["插入删除替换"],
    slug: "edit-distance",
  },

  // 技巧
  {
    id: 136, name: "只出现一次的数字", category: "技巧", difficulty: "简单",
    structures: ["数组"], stl: ["vector"],
    algorithms: [], techniques: ["异或", "位运算"],
    slug: "single-number",
  },
  {
    id: 169, name: "多数元素", category: "技巧", difficulty: "简单",
    structures: ["数组", "哈希表"], stl: ["vector", "unordered_map"],
    algorithms: ["hashing", "sorting"], techniques: ["摩尔投票"],
    slug: "majority-element",
  },
  {
    id: 75, name: "颜色分类", category: "技巧", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers", "sorting"], techniques: ["三路划分"],
    slug: "sort-colors",
  },
  {
    id: 31, name: "下一个排列", category: "技巧", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers"], techniques: ["字典序", "后缀反转"],
    slug: "next-permutation",
  },
  {
    id: 287, name: "寻找重复数", category: "技巧", difficulty: "中等",
    structures: ["数组"], stl: ["vector"],
    algorithms: ["two-pointers", "binary-search"], techniques: ["快慢指针", "值域二分"],
    slug: "find-the-duplicate-number",
  },
];

// Part 2: Patterns 10–18 (Backtracking, Graphs, Advanced Graphs, 1D/2D DP, Greedy, Intervals, Math & Geometry, Bit Manipulation)

export const DSA_PART_2 = [
  // 10. Backtracking
  [
    "subsets", "Subsets", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150"], ["Meta", "Amazon"],
    [["nums", "int[]"], "int[][]"],
    "Given an integer array nums of unique elements, return all possible subsets (the power set) without duplicate subsets.",
    [["[[1,2,3]]", "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"], ["[[0]]", "[[],[0]]"]],
    "O(n * 2^n)", "O(n)"
  ],
  [
    "combination-sum", "Combination Sum", "Backtracking", "Backtracking", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Airbnb", "Amazon"],
    [["candidates", "int[]"], ["target", "int"], "int[][]"],
    "Return a list of all unique combinations of candidates where the chosen numbers sum to target (same number may be chosen unlimited times).",
    [["[[2,3,6,7],7]", "[[2,2,3],[7]]"], ["[[2,3,5],8]", "[[2,2,2,2],[2,3,3],[3,5]]"]],
    "O(2^T)", "O(T)"
  ],
  [
    "permutations", "Permutations", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150", "Top Interview"], ["Microsoft", "Amazon"],
    [["nums", "int[]"], "int[][]"],
    "Given an array nums of distinct integers, return all the possible permutations in any order.",
    [["[[1,2,3]]", "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"], ["[[0,1]]", "[[0,1],[1,0]]"]],
    "O(n * n!)", "O(n)"
  ],
  [
    "subsets-ii", "Subsets II", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150"], ["Meta"],
    [["nums", "int[]"], "int[][]"],
    "Given an integer array nums that may contain duplicates, return all possible unique subsets.",
    [["[[1,2,2]]", "[[],[1],[1,2],[1,2,2],[2],[2,2]]"], ["[[0]]", "[[],[0]]"]],
    "O(n * 2^n)", "O(n)"
  ],
  [
    "combination-sum-ii", "Combination Sum II", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150"], ["Amazon", "Uber"],
    [["candidates", "int[]"], ["target", "int"], "int[][]"],
    "Find all unique combinations in candidates where each number may only be used once and sums to target.",
    [["[[10,1,2,7,6,1,5],8]", "[[1,1,6],[1,2,5],[1,7],[2,6]]"], ["[[2,5,2,1,2],5]", "[[1,2,2],[5]]"]],
    "O(2^n)", "O(n)"
  ],
  [
    "word-search", "Word Search", "Backtracking", "Backtracking", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["board", "string[][]"], ["word", "string"], "bool"],
    "Given an m x n grid of characters board and a string word, return true if word exists in the grid via adjacent cells.",
    [["[[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]],\"ABCCED\"]", "true"], ["[[[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]],\"ABCB\"]", "false"]],
    "O(M*N*4^L)", "O(L)"
  ],
  [
    "palindrome-partitioning", "Palindrome Partitioning", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150"], ["Google", "Meta"],
    [["s", "string"], "string[][]"],
    "Partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitionings of s.",
    [["[\"aab\"]", "[[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]"], ["[\"a\"]", "[[\"a\"]]"]],
    "O(n * 2^n)", "O(n)"
  ],
  [
    "letter-combinations-of-a-phone-number", "Letter Combinations of a Phone Number", "Backtracking", "Backtracking", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["digits", "string"], "string[]"],
    "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent.",
    [["[\"23\"]", "[\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]"], ["[\"\"]", "[]"]],
    "O(4^n)", "O(n)"
  ],
  [
    "n-queens", "N-Queens", "Backtracking", "Backtracking", "Hard",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["n", "int"], "string[][]"],
    "Place n queens on an n x n chessboard such that no two queens attack each other. Return all distinct solutions.",
    [["[4]", "[[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]"], ["[1]", "[[\"Q\"]]"]],
    "O(n!)", "O(n^2)"
  ],
  [
    "n-queens-ii", "N-Queens II", "Backtracking", "Backtracking", "Hard",
    ["Top Interview"], ["Google"],
    [["n", "int"], "int"],
    "Given an integer n, return the number of distinct solutions to the n-queens puzzle.",
    [["[4]", "2"], ["[1]", "1"]],
    "O(n!)", "O(n)"
  ],
  [
    "combinations", "Combinations", "Backtracking", "Backtracking", "Medium",
    ["Top Interview"], ["Google", "Meta"],
    [["n", "int"], ["k", "int"], "int[][]"],
    "Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n].",
    [["[4,2]", "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]"], ["[1,1]", "[[1]]"]],
    "O(C(n,k)*k)", "O(k)"
  ],
  [
    "sudoku-solver", "Sudoku Solver", "Backtracking", "Backtracking", "Hard",
    ["DSA 300"], ["Uber", "Amazon"],
    [["board", "string[][]"], "string[][]"],
    "Write a program to solve a Sudoku puzzle by filling the empty cells ('.') and return the solved board.",
    [["[[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]]", "[[\"5\",\"3\",\"4\",\"6\",\"7\",\"8\",\"9\",\"1\",\"2\"],[\"6\",\"7\",\"2\",\"1\",\"9\",\"5\",\"3\",\"4\",\"8\"],[\"1\",\"9\",\"8\",\"3\",\"4\",\"2\",\"5\",\"6\",\"7\"],[\"8\",\"5\",\"9\",\"7\",\"6\",\"1\",\"4\",\"2\",\"3\"],[\"4\",\"2\",\"6\",\"8\",\"5\",\"3\",\"7\",\"9\",\"1\"],[\"7\",\"1\",\"3\",\"9\",\"2\",\"4\",\"8\",\"5\",\"6\"],[\"9\",\"6\",\"1\",\"5\",\"3\",\"7\",\"2\",\"8\",\"4\"],[\"2\",\"8\",\"7\",\"4\",\"1\",\"9\",\"6\",\"3\",\"5\"],[\"3\",\"4\",\"5\",\"2\",\"8\",\"6\",\"1\",\"7\",\"9\"]]"], ["[[[\"5\"]]]", "[[\"5\"]]"]],
    "O(9^81)", "O(1)"
  ],
  [
    "restore-ip-addresses", "Restore IP Addresses", "Backtracking", "Backtracking", "Medium",
    ["DSA 300"], ["Meta", "Amazon"],
    [["s", "string"], "string[]"],
    "Return all possible valid IP addresses that can be formed by inserting dots into string s.",
    [["[\"25525511135\"]", "[\"255.255.11.135\",\"255.255.111.35\"]"], ["[\"0000\"]", "[\"0.0.0.0\"]"]],
    "O(1)", "O(1)"
  ],
  [
    "permutations-ii", "Permutations II", "Backtracking", "Backtracking", "Medium",
    ["DSA 300"], ["LinkedIn"],
    [["nums", "int[]"], "int[][]"],
    "Given a collection of numbers nums that might contain duplicates, return all possible unique permutations.",
    [["[[1,1,2]]", "[[1,1,2],[1,2,1],[2,1,1]]"], ["[[1,2,3]]", "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"]],
    "O(n * n!)", "O(n)"
  ],
  [
    "path-with-maximum-gold", "Path with Maximum Gold", "Backtracking", "Backtracking", "Medium",
    ["DSA 300"], ["Google"],
    [["grid", "int[][]"], "int"],
    "In a gold mine grid, collect the maximum amount of gold along a non-revisiting 4-directional path without stepping on 0 cells.",
    [["[[[0,6,0],[5,8,7],[0,9,0]]]", "24"], ["[[[1,0,7],[2,0,6],[3,4,5],[0,3,0],[9,0,20]]]", "28"]],
    "O(M*N*3^K)", "O(K)"
  ],
  [
    "combination-sum-iii", "Combination Sum III", "Backtracking", "Backtracking", "Medium",
    ["DSA 300"], ["Google"],
    [["k", "int"], ["n", "int"], "int[][]"],
    "Find all valid combinations of k numbers (from 1 to 9, each used at most once) that sum up to n.",
    [["[3,7]", "[[1,2,4]]"], ["[3,9]", "[[1,2,6],[1,3,5],[2,3,4]]"]],
    "O(C(9,k))", "O(k)"
  ],
  [
    "word-break-ii", "Word Break II", "Backtracking", "Backtracking", "Hard",
    ["DSA 300"], ["Meta", "Amazon"],
    [["s", "string"], ["wordDict", "string[]"], "string[]"],
    "Add spaces in s to construct sentences where every word is a valid dictionary word. Return all possible sentences.",
    [["[\"catsanddog\",[\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]]", "[\"cats and dog\",\"cat sand dog\"]"], ["[\"catsandog\",[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]]", "[]"]],
    "O(n * 2^n)", "O(n * 2^n)"
  ],
  [
    "expression-add-operators", "Expression Add Operators", "Backtracking", "Backtracking", "Hard",
    ["DSA 300"], ["Meta", "Google"],
    [["num", "string"], ["target", "int"], "string[]"],
    "Insert binary operators '+', '-', or '*' between digits of num so the resultant expression evaluates to target.",
    [["[\"123\",6]", "[\"1+2+3\",\"1*2*3\"]"], ["[\"232\",8]", "[\"2*3+2\",\"2+3*2\"]"]],
    "O(4^n)", "O(n)"
  ],
  [
    "partition-to-k-equal-sum-subsets", "Partition to K Equal Sum Subsets", "Backtracking", "Backtracking", "Medium",
    ["DSA 300"], ["LinkedIn"],
    [["nums", "int[]"], ["k", "int"], "bool"],
    "Return true if it is possible to divide nums into k non-empty subsets whose sums are all equal.",
    [["[[4,3,2,3,5,2,1],4]", "true"], ["[[1,2,3,4],3]", "false"]],
    "O(k * 2^n)", "O(n)"
  ],

  // 11. Graphs
  [
    "number-of-islands", "Number of Islands", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "PhonePe"],
    [["grid", "string[][]"], "int"],
    "Given an m x n 2D grid of '1's (land) and '0's (water), return the number of islands.",
    [["[[[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]]", "1"], ["[[[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]]", "3"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "max-area-of-island", "Max Area of Island", "Graph", "Graphs", "Medium",
    ["NeetCode 150"], ["Amazon", "DoorDash"],
    [["grid", "int[][]"], "int"],
    "Return the maximum area of an island (connected 1s) in grid. If there is no island, return 0.",
    [["[[[0,0,1,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,1,1,0,1,0,0,0,0,0,0,0,0],[0,1,0,0,1,1,0,0,1,0,1,0,0],[0,1,0,0,1,1,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0]]]", "6"], ["[[[0,0,0,0,0,0,0,0]]]", "0"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "clone-graph", "Clone Graph", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Google"],
    [["adjList", "int[][]"], "int[][]"],
    "Given an undirected connected graph as an adjacency list, return a deep copy of the graph.",
    [["[[[2,4],[1,3],[2,4],[1,3]]]", "[[2,4],[1,3],[2,4],[1,3]]"], ["[[[]]]", "[[]]"]],
    "O(V+E)", "O(V)"
  ],
  [
    "walls-and-gates", "Walls and Gates", "Graph", "Graphs", "Medium",
    ["NeetCode 150"], ["Meta", "Google"],
    [["rooms", "int[][]"], "int[][]"],
    "Fill each empty room (2147483647) with the distance to its nearest gate (0), avoiding walls (-1).",
    [["[[[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]]", "[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]"], ["[[[-1]]]", "[[-1]]"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "rotting-oranges", "Rotting Oranges", "Graph", "Graphs", "Medium",
    ["NeetCode 150"], ["Amazon", "Microsoft"],
    [["grid", "int[][]"], "int"],
    "Return the minimum number of minutes until no cell has a fresh orange (1). Rotten oranges (2) rot adjacent fresh ones each minute. Return -1 if impossible.",
    [["[[[2,1,1],[1,1,0],[0,1,1]]]", "4"], ["[[[2,1,1],[0,1,1],[1,0,1]]]", "-1"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "pacific-atlantic-water-flow", "Pacific Atlantic Water Flow", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Amazon"],
    [["heights", "int[][]"], "int[][]"],
    "Return coordinates [r, c] where rainwater can flow to both the Pacific (top/left) and Atlantic (bottom/right) oceans.",
    [["[[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]]", "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]"], ["[[[1]]]", "[[0,0]]"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "surrounded-regions", "Surrounded Regions", "Graph", "Graphs", "Medium",
    ["NeetCode 150", "Top Interview"], ["Google", "Amazon"],
    [["board", "string[][]"], "string[][]"],
    "Capture all 'O' regions that are 4-directionally surrounded by 'X' by flipping those 'O's into 'X's.",
    [["[[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"O\",\"X\"],[\"X\",\"X\",\"O\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]]", "[[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"X\",\"X\",\"X\"],[\"X\",\"O\",\"X\",\"X\"]]"], ["[[[\"X\"]]]", "[[\"X\"]]"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "course-schedule", "Course Schedule", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "Microsoft"],
    [["numCourses", "int"], ["prerequisites", "int[][]"], "bool"],
    "There are numCourses courses labeled 0 to numCourses-1. Return true if you can finish all courses given prerequisites [a, b].",
    [["[2,[[1,0]]]", "true"], ["[2,[[1,0],[0,1]]]", "false"]],
    "O(V+E)", "O(V+E)"
  ],
  [
    "course-schedule-ii", "Course Schedule II", "Graph", "Graphs", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Meta"],
    [["numCourses", "int"], ["prerequisites", "int[][]"], "int[]"],
    "Return a valid ordering of courses to finish all courses, or [] if impossible.",
    [["[2,[[1,0]]]", "[0,1]"], ["[1,[]]", "[0]"]],
    "O(V+E)", "O(V+E)"
  ],
  [
    "graph-valid-tree", "Graph Valid Tree", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "LinkedIn"],
    [["n", "int"], ["edges", "int[][]"], "bool"],
    "Given n nodes labeled 0 to n-1 and a list of undirected edges, check whether these edges make up a valid tree.",
    [["[5,[[0,1],[0,2],[0,3],[1,4]]]", "true"], ["[5,[[0,1],[1,2],[2,3],[1,3],[1,4]]]", "false"]],
    "O(V+E)", "O(V)"
  ],
  [
    "number-of-connected-components-in-an-undirected-graph", "Number of Connected Components in an Undirected Graph", "Graph", "Graphs", "Medium",
    ["Blind 75", "NeetCode 150"], ["Amazon", "LinkedIn"],
    [["n", "int"], ["edges", "int[][]"], "int"],
    "You have a graph of n nodes and undirected edges. Return the number of connected components in the graph.",
    [["[5,[[0,1],[1,2],[3,4]]]", "2"], ["[5,[[0,1],[1,2],[2,3],[3,4]]]", "1"]],
    "O(V+E)", "O(V)"
  ],
  [
    "redundant-connection", "Redundant Connection", "Graph", "Graphs", "Medium",
    ["NeetCode 150"], ["Google", "Amazon"],
    [["edges", "int[][]"], "int[]"],
    "In a tree of n nodes with one extra edge added, return an edge that can be removed so the resulting graph is a tree.",
    [["[[[1,2],[1,3],[2,3]]]", "[2,3]"], ["[[[1,2],[2,3],[3,4],[1,4],[1,5]]]", "[1,4]"]],
    "O(n)", "O(n)"
  ],
  [
    "word-ladder", "Word Ladder", "Graph", "Graphs", "Hard",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Meta", "Google"],
    [["beginWord", "string"], ["endWord", "string"], ["wordList", "string[]"], "int"],
    "Return the number of words in the shortest transformation sequence from beginWord to endWord changing one letter at a time.",
    [["[\"hit\",\"cog\",[\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]]", "5"], ["[\"hit\",\"cog\",[\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]]", "0"]],
    "O(M^2 * N)", "O(M * N)"
  ],
  [
    "number-of-provinces", "Number of Provinces", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Amazon", "Two Sigma"],
    [["isConnected", "int[][]"], "int"],
    "Given an n x n adjacency matrix isConnected, return the total number of provinces (connected components).",
    [["[[[1,1,0],[1,1,0],[0,0,1]]]", "2"], ["[[[1,0,0],[0,1,0],[0,0,1]]]", "3"]],
    "O(n^2)", "O(n)"
  ],
  [
    "flood-fill", "Flood Fill", "Graph", "Graphs", "Easy",
    ["DSA 300"], ["Amazon", "Apple"],
    [["image", "int[][]"], ["sr", "int"], ["sc", "int"], ["color", "int"], "int[][]"],
    "Perform a flood fill on image starting from pixel (sr, sc) with the new color and return the modified image.",
    [["[[[1,1,1],[1,1,0],[1,0,1]],1,1,2]", "[[2,2,2],[2,2,0],[2,0,1]]"], ["[[[0,0,0],[0,0,0]],0,0,0]", "[[0,0,0],[0,0,0]]"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "01-matrix", "01 Matrix", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["mat", "int[][]"], "int[][]"],
    "Given an m x n binary matrix mat, return the distance of the nearest 0 for each cell.",
    [["[[[0,0,0],[0,1,0],[0,0,0]]]", "[[0,0,0],[0,1,0],[0,0,0]]"], ["[[[0,0,0],[0,1,0],[1,1,1]]]", "[[0,0,0],[0,1,0],[1,2,1]]"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "is-graph-bipartite", "Is Graph Bipartite?", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Meta", "Google"],
    [["graph", "int[][]"], "bool"],
    "Return true if and only if the given undirected graph is bipartite (2-colorable).",
    [["[[[1,2,3],[0,2],[0,1,3],[0,2]]]", "false"], ["[[[1,3],[0,2],[1,3],[0,2]]]", "true"]],
    "O(V+E)", "O(V)"
  ],
  [
    "find-eventual-safe-states", "Find Eventual Safe States", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Google"],
    [["graph", "int[][]"], "int[]"],
    "Return an array of all safe nodes (nodes from which every possible path leads to a terminal node) sorted ascending.",
    [["[[[1,2],[2,3],[5],[0],[5],[],[]]]", "[2,4,5,6]"], ["[[[1,2,3,4],[1,2],[3,4],[0,4],[]]]", "[4]"]],
    "O(V+E)", "O(V)"
  ],
  [
    "shortest-path-in-binary-matrix", "Shortest Path in Binary Matrix", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Meta", "Amazon"],
    [["grid", "int[][]"], "int"],
    "Return the length of the shortest 8-directional clear path from top-left (0,0) to bottom-right (n-1,n-1), or -1.",
    [["[[[0,1],[1,0]]]", "2"], ["[[[0,0,0],[1,1,0],[1,1,0]]]", "4"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "accounts-merge", "Accounts Merge", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Meta", "Google"],
    [["accounts", "string[][]"], "string[][]"],
    "Merge accounts belonging to the same person (sharing at least one common email) and sort emails alphabetically.",
    [["[[[\"John\",\"johnsmith@mail.com\",\"john_newyork@mail.com\"],[\"John\",\"johnsmith@mail.com\",\"john00@mail.com\"],[\"Mary\",\"mary@mail.com\"],[\"John\",\"johnnybravo@mail.com\"]]]", "[[\"John\",\"john00@mail.com\",\"john_newyork@mail.com\",\"johnsmith@mail.com\"],[\"Mary\",\"mary@mail.com\"],[\"John\",\"johnnybravo@mail.com\"]]"], ["[[[\"Gabe\",\"a@m.co\"]]]", "[[\"Gabe\",\"a@m.co\"]]"]],
    "O(NK log NK)", "O(NK)"
  ],
  [
    "evaluate-division", "Evaluate Division", "Graph", "Graphs", "Medium",
    ["Top Interview"], ["Google", "Uber"],
    [["equations", "string[][]"], ["values", "double[]"], ["queries", "string[][]"], "double[]"],
    "Given equations A/B = k and queries C/D, return the answers to all queries, or -1.0 if undetermined.",
    [["[[[\"a\",\"b\"],[\"b\",\"c\"]],[2,3],[[\"a\",\"c\"],[\"b\",\"a\"],[\"a\",\"e\"]]]", "[6,0.5,-1]"], ["[[[\"a\",\"b\"]],[0.5],[[\"a\",\"b\"],[\"b\",\"a\"]]]", "[0.5,2]"]],
    "O(Q*(V+E))", "O(V+E)"
  ],
  [
    "minimum-genetic-mutation", "Minimum Genetic Mutation", "Graph", "Graphs", "Medium",
    ["Top Interview"], ["Twitter"],
    [["startGene", "string"], ["endGene", "string"], ["bank", "string[]"], "int"],
    "Return the minimum number of single-character mutations needed to mutate from startGene to endGene using bank, or -1.",
    [["[\"AACCGGTT\",\"AACCGGTA\",[\"AACCGGTA\"]]", "1"], ["[\"AACCGGTT\",\"AAACGGTA\",[\"AACCGGTA\",\"AACCGCTA\",\"AAACGGTA\"]]", "2"]],
    "O(B)", "O(B)"
  ],
  [
    "snakes-and-ladders", "Snakes and Ladders", "Graph", "Graphs", "Medium",
    ["Top Interview"], ["Amazon", "Uber"],
    [["board", "int[][]"], "int"],
    "Return the least number of dice rolls required to reach the square n^2 on a Boustrophedon Snakes and Ladders board, or -1.",
    [["[[[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]]", "4"], ["[[[-1,-1],[-1,3]]]", "1"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "open-the-lock", "Open the Lock", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Google"],
    [["deadends", "string[]"], ["target", "string"], "int"],
    "Return the minimum total number of turns required to open a 4-wheel lock starting from \"0000\" avoiding deadends, or -1.",
    [["[[\"0201\",\"0101\",\"0102\",\"1212\",\"2002\"],\"0202\"]", "6"], ["[[\"8888\"],\"0009\"]", "1"]],
    "O(10^4)", "O(10^4)"
  ],
  [
    "keys-and-rooms", "Keys and Rooms", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["rooms", "int[][]"], "bool"],
    "Starting from room 0, each room holds keys to other rooms. Return true if you can visit all rooms.",
    [["[[[1],[2],[3],[]]]", "true"], ["[[[1,3],[3,0,1],[2],[0]]]", "false"]],
    "O(V+E)", "O(V)"
  ],
  [
    "sliding-puzzle", "Sliding Puzzle", "Graph", "Graphs", "Hard",
    ["DSA 300"], ["Airbnb"],
    [["board", "int[][]"], "int"],
    "Return the least number of moves required so that the 2x3 board becomes [[1,2,3],[4,5,0]], or -1 if impossible.",
    [["[[[1,2,3],[4,0,5]]]", "1"], ["[[[1,2,3],[5,4,0]]]", "-1"]],
    "O(6!)", "O(6!)"
  ],
  [
    "jump-game-iii", "Jump Game III", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Amazon"],
    [["arr", "int[]"], ["start", "int"], "bool"],
    "Starting at index start, you can jump to i + arr[i] or i - arr[i]. Return true if you can reach any index with value 0.",
    [["[[4,2,3,0,3,1,2],5]", "true"], ["[[3,0,2,1,2],2]", "false"]],
    "O(n)", "O(n)"
  ],
  [
    "word-ladder-ii", "Word Ladder II", "Graph", "Graphs", "Hard",
    ["DSA 300"], ["Amazon", "Google"],
    [["beginWord", "string"], ["endWord", "string"], ["wordList", "string[]"], "string[][]"],
    "Return all shortest transformation sequences from beginWord to endWord using wordList.",
    [["[\"hit\",\"cog\",[\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]]", "[[\"hit\",\"hot\",\"dot\",\"dog\",\"cog\"],[\"hit\",\"hot\",\"lot\",\"log\",\"cog\"]]"], ["[\"hit\",\"cog\",[\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]]", "[]"]],
    "O(M^2*N)", "O(M*N)"
  ],
  [
    "minimum-height-trees", "Minimum Height Trees", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Google"],
    [["n", "int"], ["edges", "int[][]"], "int[]"],
    "Return a list of all root labels of Minimum Height Trees (MHTs) for the given undirected tree.",
    [["[4,[[1,0],[1,2],[1,3]]]", "[1]"], ["[6,[[3,0],[3,1],[3,2],[3,4],[5,4]]]", "[3,4]"]],
    "O(V)", "O(V)"
  ],
  [
    "shortest-bridge", "Shortest Bridge", "Graph", "Graphs", "Medium",
    ["DSA 300"], ["Google", "Uber"],
    [["grid", "int[][]"], "int"],
    "In an n x n binary matrix with two islands of 1s, return the smallest number of 0s you must flip to connect the two islands.",
    [["[[[0,1],[1,0]]]", "1"], ["[[[0,1,0],[0,0,0],[0,0,1]]]", "2"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "bus-routes", "Bus Routes", "Graph", "Graphs", "Hard",
    ["DSA 300"], ["Google", "Uber"],
    [["routes", "int[][]"], ["source", "int"], ["target", "int"], "int"],
    "Return the least number of buses you must take to travel from source stop to target stop, or -1 if impossible.",
    [["[[[1,2,7],[3,6,7]],1,6]", "2"], ["[[[7,12],[4,5,15],[6],[15,19],[9,12,13]],15,12]", "-1"]],
    "O(N*K)", "O(N*K)"
  ],

  // 12. Advanced Graphs
  [
    "reconstruct-itinerary", "Reconstruct Itinerary", "Graph", "Advanced Graphs", "Hard",
    ["NeetCode 150"], ["Google", "Uber"],
    [["tickets", "string[][]"], "string[]"],
    "Reconstruct the lexicographically smallest Eulerian itinerary starting from \"JFK\" using all airline tickets once.",
    [["[[[\"MUC\",\"LHR\"],[\"JFK\",\"MUC\"],[\"SFO\",\"SJC\"],[\"LHR\",\"SFO\"]]]", "[\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]"], ["[[[\"JFK\",\"SFO\"],[\"JFK\",\"ATL\"],[\"SFO\",\"ATL\"],[\"ATL\",\"JFK\"],[\"ATL\",\"SFO\"]]]", "[\"JFK\",\"ATL\",\"JFK\",\"SFO\",\"ATL\",\"SFO\"]"]],
    "O(E log E)", "O(E)"
  ],
  [
    "min-cost-to-connect-all-points", "Min Cost to Connect All Points", "Graph", "Advanced Graphs", "Medium",
    ["NeetCode 150"], ["Microsoft", "Amazon"],
    [["points", "int[][]"], "int"],
    "Return the minimum Manhattan distance cost to connect all 2D points (Minimum Spanning Tree).",
    [["[[[0,0],[2,2],[3,10],[5,2],[7,0]]]", "20"], ["[[[3,12],[-2,5],[-4,1]]]", "18"]],
    "O(n^2)", "O(n)"
  ],
  [
    "network-delay-time", "Network Delay Time", "Graph", "Advanced Graphs", "Medium",
    ["NeetCode 150"], ["Google", "Amazon"],
    [["times", "int[][]"], ["n", "int"], ["k", "int"], "int"],
    "Return the minimum time it takes for all n nodes to receive a signal sent from node k, or -1 if impossible.",
    [["[[[2,1,1],[2,3,1],[3,4,1]],4,2]", "2"], ["[[[1,2,1]],2,2]", "-1"]],
    "O(E log V)", "O(V+E)"
  ],
  [
    "swim-in-rising-water", "Swim in Rising Water", "Graph", "Advanced Graphs", "Hard",
    ["NeetCode 150"], ["Google"],
    [["grid", "int[][]"], "int"],
    "Return the least time t until you can swim from top-left (0,0) to bottom-right (n-1,n-1) when water level equals t.",
    [["[[[0,2],[1,3]]]", "3"], ["[[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]]", "16"]],
    "O(n^2 log n)", "O(n^2)"
  ],
  [
    "alien-dictionary", "Alien Dictionary", "Graph", "Advanced Graphs", "Hard",
    ["Blind 75", "NeetCode 150"], ["Meta", "Airbnb", "Google"],
    [["words", "string[]"], "string"],
    "Given a list of words sorted lexicographically in an alien language, return a string of the unique letters in valid order, or \"\".",
    [["[[\"wrt\",\"wrf\",\"er\",\"ett\",\"rftt\"]]", "\"wertf\""], ["[[\"z\",\"x\",\"z\"]]", "\"\""]],
    "O(C)", "O(1)"
  ],
  [
    "cheapest-flights-within-k-stops", "Cheapest Flights Within K Stops", "Graph", "Advanced Graphs", "Medium",
    ["NeetCode 150"], ["Airbnb", "Amazon"],
    [["n", "int"], ["flights", "int[][]"], ["src", "int"], ["dst", "int"], ["k", "int"], "int"],
    "Find the cheapest price from src to dst with at most k stops, or -1 if no such route exists.",
    [["[4,[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]],0,3,1]", "700"], ["[3,[[0,1,100],[1,2,100],[0,2,500]],0,2,0]", "500"]],
    "O(K * E)", "O(V)"
  ],
  [
    "path-with-minimum-effort", "Path With Minimum Effort", "Graph", "Advanced Graphs", "Medium",
    ["DSA 300"], ["Google"],
    [["heights", "int[][]"], "int"],
    "Return the minimum effort (maximum absolute height difference between consecutive cells) to travel from top-left to bottom-right.",
    [["[[[1,2,2],[3,8,2],[5,3,5]]]", "2"], ["[[[1,2,3],[3,8,4],[5,3,5]]]", "1"]],
    "O(m*n log(m*n))", "O(m*n)"
  ],
  [
    "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance", "Find the City With the Smallest Number of Neighbors", "Graph", "Advanced Graphs", "Medium",
    ["DSA 300"], ["Amazon"],
    [["n", "int"], ["edges", "int[][]"], ["distanceThreshold", "int"], "int"],
    "Return the city with the smallest number of cities reachable within distanceThreshold (tie-break by greatest city index).",
    [["[4,[[0,1,3],[1,2,1],[1,3,4],[2,3,1]],4]", "3"], ["[5,[[0,1,2],[0,4,8],[1,2,3],[1,4,2],[2,3,1],[3,4,1]],2]", "0"]],
    "O(V^3)", "O(V^2)"
  ],
  [
    "critical-connections-in-a-network", "Critical Connections in a Network", "Graph", "Advanced Graphs", "Hard",
    ["DSA 300"], ["Amazon"],
    [["n", "int"], ["connections", "int[][]"], "int[][]"],
    "Find all critical connections (bridges) in an undirected connected network of n servers.",
    [["[4,[[0,1],[1,2],[2,0],[1,3]]]", "[[1,3]]"], ["[2,[[0,1]]]", "[[0,1]]"]],
    "O(V+E)", "O(V+E)"
  ],
  [
    "making-a-large-island", "Making A Large Island", "Graph", "Advanced Graphs", "Hard",
    ["DSA 300"], ["Meta", "Google"],
    [["grid", "int[][]"], "int"],
    "You are allowed to change at most one 0 to be 1. Return the size of the largest island in grid after applying this operation.",
    [["[[[1,0],[0,1]]]", "3"], ["[[[1,1],[1,0]]]", "4"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "shortest-path-visiting-all-nodes", "Shortest Path Visiting All Nodes", "Graph", "Advanced Graphs", "Hard",
    ["DSA 300"], ["Google"],
    [["graph", "int[][]"], "int"],
    "Return the length of the shortest path that visits every node in the undirected connected graph (revisiting allowed).",
    [["[[[1,2,3],[0],[0],[0]]]", "4"], ["[[[1],[0,2,4],[1,3,4],[2],[1,2]]]", "4"]],
    "O(n * 2^n)", "O(n * 2^n)"
  ],
  [
    "connecting-cities-with-minimum-cost", "Connecting Cities With Minimum Cost", "Graph", "Advanced Graphs", "Medium",
    ["DSA 300"], ["Amazon"],
    [["n", "int"], ["connections", "int[][]"], "int"],
    "Return the minimum cost to connect all n cities with bidirectional edges, or -1 if impossible.",
    [["[3,[[1,2,5],[1,3,6],[2,3,1]]]", "6"], ["[4,[[1,2,3],[3,4,4]]]", "-1"]],
    "O(E log E)", "O(V)"
  ],

  // 13. 1D Dynamic Programming
  [
    "climbing-stairs", "Climbing Stairs", "Dynamic Programming", "1D Dynamic Programming", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["n", "int"], "int"],
    "You are climbing a staircase of n steps. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.",
    [["[2]", "2"], ["[3]", "3"], ["[5]", "8"]],
    "O(n)", "O(1)"
  ],
  [
    "min-cost-climbing-stairs", "Min Cost Climbing Stairs", "Dynamic Programming", "1D Dynamic Programming", "Easy",
    ["NeetCode 150"], ["Amazon"],
    [["cost", "int[]"], "int"],
    "You can start from step 0 or 1 and climb 1 or 2 steps after paying cost[i]. Return the minimum cost to reach the top.",
    [["[[10,15,20]]", "15"], ["[[1,100,1,1,1,100,1,1,100,1]]", "6"]],
    "O(n)", "O(1)"
  ],
  [
    "house-robber", "House Robber", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Google", "Airbnb"],
    [["nums", "int[]"], "int"],
    "Return the maximum amount of money you can rob tonight without robbing two adjacent houses.",
    [["[[1,2,3,1]]", "4"], ["[[2,7,9,3,1]]", "12"]],
    "O(n)", "O(1)"
  ],
  [
    "house-robber-ii", "House Robber II", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Microsoft"],
    [["nums", "int[]"], "int"],
    "All houses are arranged in a circle (first and last are adjacent). Return the maximum amount you can rob without alerting police.",
    [["[[2,3,2]]", "3"], ["[[1,2,3,1]]", "4"]],
    "O(n)", "O(1)"
  ],
  [
    "longest-palindromic-substring", "Longest Palindromic Substring", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["s", "string"], "string"],
    "Given a string s, return the longest palindromic substring in s.",
    [["[\"babad\"]", "\"bab\""], ["[\"cbbd\"]", "\"bb\""]],
    "O(n^2)", "O(1)"
  ],
  [
    "palindromic-substrings", "Palindromic Substrings", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Google"],
    [["s", "string"], "int"],
    "Given a string s, return the number of palindromic substrings in it.",
    [["[\"abc\"]", "3"], ["[\"aaa\"]", "6"]],
    "O(n^2)", "O(1)"
  ],
  [
    "decode-ways", "Decode Ways", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Uber"],
    [["s", "string"], "int"],
    "A message containing letters A-Z is encoded as 1-26. Given a string s of digits, return the total number of ways to decode it.",
    [["[\"12\"]", "2"], ["[\"226\"]", "3"], ["[\"06\"]", "0"]],
    "O(n)", "O(1)"
  ],
  [
    "coin-change", "Coin Change", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft", "Flipkart"],
    [["coins", "int[]"], ["amount", "int"], "int"],
    "Return the fewest number of coins needed to make up amount, or -1 if that amount cannot be made up.",
    [["[[1,2,5],11]", "3"], ["[[2],3]", "-1"], ["[[1],0]", "0"]],
    "O(amount * coins)", "O(amount)"
  ],
  [
    "maximum-product-subarray", "Maximum Product Subarray", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["LinkedIn", "Amazon"],
    [["nums", "int[]"], "int"],
    "Given an integer array nums, find a contiguous subarray that has the largest product, and return the product.",
    [["[[2,3,-2,4]]", "6"], ["[[-2,0,-1]]", "0"]],
    "O(n)", "O(1)"
  ],
  [
    "word-break", "Word Break", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Amazon", "Google"],
    [["s", "string"], ["wordDict", "string[]"], "bool"],
    "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a sequence of dictionary words.",
    [["[\"leetcode\",[\"leet\",\"code\"]]", "true"], ["[\"catsandog\",[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]]", "false"]],
    "O(n^2)", "O(n)"
  ],
  [
    "longest-increasing-subsequence", "Longest Increasing Subsequence", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Microsoft", "Google"],
    [["nums", "int[]"], "int"],
    "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
    [["[[10,9,2,5,3,7,101,18]]", "4"], ["[[0,1,0,3,2,3]]", "4"]],
    "O(n log n)", "O(n)"
  ],
  [
    "partition-equal-subset-sum", "Partition Equal Subset Sum", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["NeetCode 150"], ["Meta", "Amazon"],
    [["nums", "int[]"], "bool"],
    "Return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal.",
    [["[[1,5,11,5]]", "true"], ["[[1,2,3,5]]", "false"]],
    "O(n * sum)", "O(sum)"
  ],
  [
    "fibonacci-number", "Fibonacci Number", "Dynamic Programming", "1D Dynamic Programming", "Easy",
    ["DSA 300"], ["Amazon", "Apple"],
    [["n", "int"], "int"],
    "Calculate F(n) in the Fibonacci sequence where F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2).",
    [["[2]", "1"], ["[4]", "3"]],
    "O(n)", "O(1)"
  ],
  [
    "n-th-tribonacci-number", "N-th Tribonacci Number", "Dynamic Programming", "1D Dynamic Programming", "Easy",
    ["DSA 300"], ["Amazon"],
    [["n", "int"], "int"],
    "Given n, return the value of Tn where T0 = 0, T1 = 1, T2 = 1, and Tn+3 = Tn + Tn+1 + Tn+2.",
    [["[4]", "4"], ["[25]", "1389537"]],
    "O(n)", "O(1)"
  ],
  [
    "combination-sum-iv", "Combination Sum IV", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google", "Meta"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Return the number of possible ordered combinations from distinct integers nums that add up to target.",
    [["[[1,2,3],4]", "7"], ["[[9],3]", "0"]],
    "O(target * n)", "O(target)"
  ],
  [
    "perfect-squares", "Perfect Squares", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google"],
    [["n", "int"], "int"],
    "Given an integer n, return the least number of perfect square numbers (1, 4, 9, 16...) that sum to n.",
    [["[12]", "3"], ["[13]", "2"]],
    "O(n sqrt(n))", "O(n)"
  ],
  [
    "integer-break", "Integer Break", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Apple"],
    [["n", "int"], "int"],
    "Break an integer n into the sum of k >= 2 positive integers, and maximize the product of those integers.",
    [["[2]", "1"], ["[10]", "36"]],
    "O(n)", "O(1)"
  ],
  [
    "delete-and-earn", "Delete and Earn", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Goldman Sachs", "Amazon"],
    [["nums", "int[]"], "int"],
    "Pick any nums[i] to earn nums[i] points while deleting all nums[i]-1 and nums[i]+1. Return the maximum points you can earn.",
    [["[[3,4,2]]", "6"], ["[[2,2,3,3,3,4]]", "9"]],
    "O(n + M)", "O(M)"
  ],
  [
    "frog-jump", "Frog Jump", "Dynamic Programming", "1D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google", "Meta"],
    [["stones", "int[]"], "bool"],
    "A frog crosses a river on sorted stone positions. If last jump was k, next jump can be k-1, k, or k+1. Return true if it reaches the last stone.",
    [["[[0,1,3,5,6,8,12,17]]", "true"], ["[[0,1,2,3,4,8,9,11]]", "false"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "minimum-cost-for-tickets", "Minimum Cost For Tickets", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google"],
    [["days", "int[]"], ["costs", "int[]"], "int"],
    "Given travel days and 1-day, 7-day, 30-day pass costs, return the minimum dollars needed to cover every travel day.",
    [["[[1,4,6,7,8,20],[2,7,15]]", "11"], ["[[1,2,3,4,5,6,7,8,9,10,30,31],[2,7,15]]", "17"]],
    "O(n)", "O(n)"
  ],
  [
    "solving-questions-with-brainpower", "Solving Questions With Brainpower", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google"],
    [["questions", "int[][]"], "int"],
    "Each question [points, brainpower] lets you earn points and skip the next brainpower questions, or skip it. Return max points.",
    [["[[[3,2],[4,3],[4,4],[2,5]]]", "5"], ["[[[1,1],[2,2],[3,3],[4,4],[5,5]]]", "7"]],
    "O(n)", "O(n)"
  ],
  [
    "count-ways-to-build-good-strings", "Count Ways To Build Good Strings", "Dynamic Programming", "1D Dynamic Programming", "Medium",
    ["DSA 300"], ["Amazon"],
    [["low", "int"], ["high", "int"], ["zero", "int"], ["one", "int"], "int"],
    "Count good strings of length between low and high built by appending '0' zero times or '1' one times, modulo 10^9 + 7.",
    [["[3,3,1,1]", "8"], ["[2,3,1,2]", "5"]],
    "O(high)", "O(high)"
  ],
  [
    "maximum-profit-in-job-scheduling", "Maximum Profit in Job Scheduling", "Dynamic Programming", "1D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google", "DoorDash"],
    [["startTime", "int[]"], ["endTime", "int[]"], ["profit", "int[]"], "int"],
    "Return the maximum profit from scheduling non-overlapping jobs given startTime, endTime, and profit arrays.",
    [["[[1,2,3,3],[3,4,5,6],[50,10,40,70]]", "120"], ["[[1,2,3,4,6],[3,5,10,6,9],[20,20,100,70,60]]", "150"]],
    "O(n log n)", "O(n)"
  ],

  // 14. 2D Dynamic Programming
  [
    "unique-paths", "Unique Paths", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Amazon"],
    [["m", "int"], ["n", "int"], "int"],
    "A robot starts at top-left of an m x n grid and can only move down or right. How many unique paths lead to bottom-right?",
    [["[3,7]", "28"], ["[3,2]", "3"]],
    "O(m*n)", "O(n)"
  ],
  [
    "unique-paths-ii", "Unique Paths II", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Top Interview"], ["Amazon", "Bloomberg"],
    [["obstacleGrid", "int[][]"], "int"],
    "Return the number of unique paths from top-left to bottom-right in a grid with obstacles (1).",
    [["[[[0,0,0],[0,1,0],[0,0,0]]]", "2"], ["[[[0,1],[0,0]]]", "1"]],
    "O(m*n)", "O(n)"
  ],
  [
    "minimum-path-sum", "Minimum Path Sum", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Top Interview"], ["Amazon", "Google"],
    [["grid", "int[][]"], "int"],
    "Find a path from top-left to bottom-right moving only down or right that minimizes the sum of all numbers along its path.",
    [["[[[1,3,1],[1,5,1],[4,2,1]]]", "7"], ["[[[1,2,3],[4,5,6]]]", "12"]],
    "O(m*n)", "O(n)"
  ],
  [
    "longest-common-subsequence", "Longest Common Subsequence", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Google"],
    [["text1", "string"], ["text2", "string"], "int"],
    "Given two strings text1 and text2, return the length of their longest common subsequence.",
    [["[\"abcde\",\"ace\"]", "3"], ["[\"abc\",\"def\"]", "0"]],
    "O(m*n)", "O(min(m,n))"
  ],
  [
    "best-time-to-buy-and-sell-stock-with-cooldown", "Best Time to Buy and Sell Stock with Cooldown", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["NeetCode 150"], ["Google"],
    [["prices", "int[]"], "int"],
    "Maximize stock trading profit with unlimited transactions and a mandatory 1-day cooldown after selling.",
    [["[[1,2,3,0,2]]", "3"], ["[[1]]", "0"]],
    "O(n)", "O(1)"
  ],
  [
    "coin-change-ii", "Coin Change II", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["NeetCode 150"], ["Amazon", "Bloomberg"],
    [["amount", "int"], ["coins", "int[]"], "int"],
    "Return the number of combinations of coins that make up that amount.",
    [["[5,[1,2,5]]", "4"], ["[3,[2]]", "0"]],
    "O(amount * n)", "O(amount)"
  ],
  [
    "target-sum", "Target Sum", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["NeetCode 150"], ["Meta", "Google"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Count the number of ways to assign '+' and '-' before each integer in nums so the expression evaluates to target.",
    [["[[1,1,1,1,1],3]", "5"], ["[[1],1]", "1"]],
    "O(n * sum)", "O(sum)"
  ],
  [
    "interleaving-string", "Interleaving String", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["s1", "string"], ["s2", "string"], ["s3", "string"], "bool"],
    "Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2.",
    [["[\"aabcc\",\"dbbca\",\"aadbbcbcac\"]", "true"], ["[\"aabcc\",\"dbbca\",\"aadbbbaccc\"]", "false"]],
    "O(m*n)", "O(n)"
  ],
  [
    "longest-increasing-path-in-a-matrix", "Longest Increasing Path in a Matrix", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["NeetCode 150"], ["Google", "Meta"],
    [["matrix", "int[][]"], "int"],
    "Given an m x n integers matrix, return the length of the longest strictly increasing path in matrix.",
    [["[[[9,9,4],[6,6,8],[2,1,1]]]", "4"], ["[[[3,4,5],[3,2,6],[2,2,1]]]", "4"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "distinct-subsequences", "Distinct Subsequences", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["NeetCode 150"], ["Google"],
    [["s", "string"], ["t", "string"], "int"],
    "Given two strings s and t, return the number of distinct subsequences of s which equal t.",
    [["[\"rabbbit\",\"rabbit\"]", "3"], ["[\"babgbag\",\"bag\"]", "5"]],
    "O(m*n)", "O(n)"
  ],
  [
    "edit-distance", "Edit Distance", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["NeetCode 150", "Top Interview"], ["Google", "Amazon", "Microsoft"],
    [["word1", "string"], ["word2", "string"], "int"],
    "Return the minimum number of operations (insert, delete, replace a character) required to convert word1 to word2.",
    [["[\"horse\",\"ros\"]", "3"], ["[\"intention\",\"execution\"]", "5"]],
    "O(m*n)", "O(n)"
  ],
  [
    "burst-balloons", "Burst Balloons", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["NeetCode 150"], ["Google", "Amazon"],
    [["nums", "int[]"], "int"],
    "Burst all balloons wisely to maximize the total coins collected (bursting balloon i yields nums[i-1]*nums[i]*nums[i+1]).",
    [["[[3,1,5,8]]", "167"], ["[[1,5]]", "10"]],
    "O(n^3)", "O(n^2)"
  ],
  [
    "regular-expression-matching", "Regular Expression Matching", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["NeetCode 150"], ["Meta", "Google"],
    [["s", "string"], ["p", "string"], "bool"],
    "Implement regular expression matching with support for '.' (any single char) and '*' (zero or more of preceding element).",
    [["[\"aa\",\"a\"]", "false"], ["[\"aa\",\"a*\"]", "true"], ["[\"ab\",\".*\"]", "true"]],
    "O(m*n)", "O(m*n)"
  ],
  [
    "maximal-square", "Maximal Square", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Top Interview"], ["Google", "Apple"],
    [["matrix", "string[][]"], "int"],
    "Given an m x n binary matrix filled with '0's and '1's, find the largest square containing only '1's and return its area.",
    [["[[[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]]", "4"], ["[[[\"0\"]]]", "0"]],
    "O(m*n)", "O(n)"
  ],
  [
    "triangle", "Triangle", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["Top Interview"], ["Amazon"],
    [["triangle", "int[][]"], "int"],
    "Given a triangle array, return the minimum path sum from top to bottom moving to adjacent indices on the row below.",
    [["[[[2],[3,4],[6,5,7],[4,1,8,3]]]", "11"], ["[[[-10]]]", "-10"]],
    "O(n^2)", "O(n)"
  ],
  [
    "best-time-to-buy-and-sell-stock-iii", "Best Time to Buy and Sell Stock III", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["Top Interview"], ["Amazon"],
    [["prices", "int[]"], "int"],
    "Find the maximum profit you can achieve with at most two stock transactions.",
    [["[[3,3,5,0,0,3,1,4]]", "6"], ["[[1,2,3,4,5]]", "4"]],
    "O(n)", "O(1)"
  ],
  [
    "best-time-to-buy-and-sell-stock-iv", "Best Time to Buy and Sell Stock IV", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["Top Interview"], ["Google"],
    [["k", "int"], ["prices", "int[]"], "int"],
    "Find the maximum profit you can achieve with at most k stock transactions.",
    [["[2,[2,4,1]]", "2"], ["[2,[3,2,6,5,0,3]]", "7"]],
    "O(n*k)", "O(k)"
  ],
  [
    "wildcard-matching", "Wildcard Matching", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["DSA 300"], ["Meta", "Google"],
    [["s", "string"], ["p", "string"], "bool"],
    "Implement wildcard pattern matching with support for '?' (any single char) and '*' (any sequence of characters).",
    [["[\"aa\",\"a\"]", "false"], ["[\"aa\",\"*\"]", "true"]],
    "O(m*n)", "O(n)"
  ],
  [
    "russian-doll-envelopes", "Russian Doll Envelopes", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google"],
    [["envelopes", "int[][]"], "int"],
    "Return the maximum number of envelopes [w, h] you can Russian doll (one strictly fits inside another).",
    [["[[[5,4],[6,4],[6,7],[2,3]]]", "3"], ["[[[1,1],[1,1],[1,1]]]", "1"]],
    "O(n log n)", "O(n)"
  ],
  [
    "stone-game", "Stone Game", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google"],
    [["piles", "int[]"], "bool"],
    "Alice and Bob take turns picking from either end of even-length piles of stones. Return true if Alice wins with optimal play.",
    [["[[5,3,4,5]]", "true"], ["[[3,7,2,3]]", "true"]],
    "O(1)", "O(1)"
  ],
  [
    "minimum-cost-to-cut-a-stick", "Minimum Cost to Cut a Stick", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google"],
    [["n", "int"], ["cuts", "int[]"], "int"],
    "Given a wooden stick of length n and cut positions cuts, return the minimum total cost of making all the cuts.",
    [["[7,[1,3,4,5]]", "16"], ["[9,[5,6,1,4,2]]", "22"]],
    "O(c^3)", "O(c^2)"
  ],
  [
    "longest-palindromic-subsequence", "Longest Palindromic Subsequence", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["DSA 300"], ["Amazon", "LinkedIn"],
    [["s", "string"], "int"],
    "Given a string s, find the longest palindromic subsequence's length in s.",
    [["[\"bbbab\"]", "4"], ["[\"cbbd\"]", "2"]],
    "O(n^2)", "O(n)"
  ],
  [
    "minimum-insertion-steps-to-make-a-string-palindrome", "Minimum Insertion Steps to Make a String Palindrome", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google"],
    [["s", "string"], "int"],
    "Return the minimum number of character insertions needed to make string s a palindrome.",
    [["[\"zzazz\"]", "0"], ["[\"mbadm\"]", "2"]],
    "O(n^2)", "O(n)"
  ],
  [
    "scramble-string", "Scramble String", "Dynamic Programming", "2D Dynamic Programming", "Hard",
    ["DSA 300"], ["Google"],
    [["s1", "string"], ["s2", "string"], "bool"],
    "Return true if s2 is a scrambled string of s1 obtained by recursively splitting and optionally swapping substrings.",
    [["[\"great\",\"rgeat\"]", "true"], ["[\"abcde\",\"caebd\"]", "false"]],
    "O(n^4)", "O(n^3)"
  ],
  [
    "ones-and-zeroes", "Ones and Zeroes", "Dynamic Programming", "2D Dynamic Programming", "Medium",
    ["DSA 300"], ["Google"],
    [["strs", "string[]"], ["m", "int"], ["n", "int"], "int"],
    "Return the size of the largest subset of binary strings strs such that there are at most m 0's and n 1's.",
    [["[[\"10\",\"0001\",\"111001\",\"1\",\"0\"],5,3]", "4"], ["[[\"10\",\"0\",\"1\"],1,1]", "2"]],
    "O(L*m*n)", "O(m*n)"
  ],

  // 15. Greedy
  [
    "maximum-subarray", "Maximum Subarray", "Array", "Greedy", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Microsoft", "LinkedIn", "Amazon"],
    [["nums", "int[]"], "int"],
    "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    [["[[-2,1,-3,4,-1,2,1,-5,4]]", "6"], ["[[5,4,-1,7,8]]", "23"]],
    "O(n)", "O(1)"
  ],
  [
    "jump-game", "Jump Game", "Array", "Greedy", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["nums", "int[]"], "bool"],
    "Each element nums[i] represents your maximum jump length at index i. Return true if you can reach the last index.",
    [["[[2,3,1,1,4]]", "true"], ["[[3,2,1,0,4]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "jump-game-ii", "Jump Game II", "Array", "Greedy", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], "int"],
    "Return the minimum number of jumps to reach the last index nums[n - 1].",
    [["[[2,3,1,1,4]]", "2"], ["[[2,3,0,1,4]]", "2"]],
    "O(n)", "O(1)"
  ],
  [
    "gas-station", "Gas Station", "Array", "Greedy", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["gas", "int[]"], ["cost", "int[]"], "int"],
    "Return the starting gas station's index if you can travel around the circuit once clockwise, otherwise return -1.",
    [["[[1,2,3,4,5],[3,4,5,1,2]]", "3"], ["[[2,3,4],[3,4,3]]", "-1"]],
    "O(n)", "O(1)"
  ],
  [
    "hand-of-straights", "Hand of Straights", "Array", "Greedy", "Medium",
    ["NeetCode 150"], ["Google"],
    [["hand", "int[]"], ["groupSize", "int"], "bool"],
    "Return true if you can rearrange the cards in hand into groups of size groupSize consisting of consecutive cards.",
    [["[[1,2,3,6,2,3,4,7,8],3]", "true"], ["[[1,2,3,4,5],4]", "false"]],
    "O(n log n)", "O(n)"
  ],
  [
    "merge-triplets-to-form-target-triplet", "Merge Triplets to Form Target Triplet", "Array", "Greedy", "Medium",
    ["NeetCode 150"], ["Google"],
    [["triplets", "int[][]"], ["target", "int[]"], "bool"],
    "Return true if it is possible to obtain the target triplet by taking element-wise max of selected triplets.",
    [["[[[2,5,3],[1,8,4],[1,7,5]],[2,7,5]]", "true"], ["[[[3,4,5],[4,5,6]],[3,2,5]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "valid-parenthesis-string", "Valid Parenthesis String", "String", "Greedy", "Medium",
    ["NeetCode 150"], ["Meta", "Amazon"],
    [["s", "string"], "bool"],
    "Given a string s containing '(', ')', and '*' (wildcard for '(', ')', or empty), return true if s can be valid.",
    [["[\"(*)\"]", "true"], ["[\"(*))\"]", "true"]],
    "O(n)", "O(1)"
  ],
  [
    "candy", "Candy", "Array", "Greedy", "Hard",
    ["Top Interview"], ["Google", "Amazon"],
    [["ratings", "int[]"], "int"],
    "Children stand in a line with ratings. Each gets >=1 candy and higher-rated neighbors get more. Return minimum total candies.",
    [["[[1,0,2]]", "5"], ["[[1,2,2]]", "4"]],
    "O(n)", "O(n)"
  ],
  [
    "assign-cookies", "Assign Cookies", "Array", "Greedy", "Easy",
    ["DSA 300"], ["Amazon"],
    [["g", "int[]"], ["s", "int[]"], "int"],
    "Maximize the number of content children given child greed factors g and cookie sizes s.",
    [["[[1,2,3],[1,1]]", "1"], ["[[1,2],[1,2,3]]", "2"]],
    "O(n log n)", "O(1)"
  ],
  [
    "lemonade-change", "Lemonade Change", "Array", "Greedy", "Easy",
    ["DSA 300"], ["Google"],
    [["bills", "int[]"], "bool"],
    "Customers pay with $5, $10, or $20 bills for $5 lemonade. Starting with $0 change, return true if you can provide exact change to every customer.",
    [["[[5,5,5,10,20]]", "true"], ["[[5,5,10,10,20]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "maximum-sum-circular-subarray", "Maximum Sum Circular Subarray", "Array", "Greedy", "Medium",
    ["Top Interview"], ["Google"],
    [["nums", "int[]"], "int"],
    "Given a circular integer array nums, return the maximum possible sum of a non-empty subarray of nums.",
    [["[[1,-2,3,-2]]", "3"], ["[[5,-3,5]]", "10"]],
    "O(n)", "O(1)"
  ],
  [
    "minimum-number-of-arrows-to-burst-balloons", "Minimum Number of Arrows to Burst Balloons", "Array", "Greedy", "Medium",
    ["Top Interview"], ["Microsoft", "Amazon"],
    [["points", "int[][]"], "int"],
    "Return the minimum number of vertical arrows that must be shot to burst all balloons [xstart, xend].",
    [["[[[10,16],[2,8],[1,6],[7,12]]]", "2"], ["[[[1,2],[3,4],[5,6],[7,8]]]", "4"]],
    "O(n log n)", "O(1)"
  ],
  [
    "wiggle-subsequence", "Wiggle Subsequence", "Array", "Greedy", "Medium",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], "int"],
    "Return the length of the longest subsequence of nums whose differences strictly alternate between positive and negative.",
    [["[[1,7,4,9,2,5]]", "6"], ["[[1,17,5,10,13,15,10,5,16,8]]", "7"]],
    "O(n)", "O(1)"
  ],
  [
    "maximum-units-on-a-truck", "Maximum Units on a Truck", "Array", "Greedy", "Easy",
    ["DSA 300"], ["Amazon"],
    [["boxTypes", "int[][]"], ["truckSize", "int"], "int"],
    "Given boxTypes [numberOfBoxes, unitsPerBox] and truckSize, return the maximum total units you can load onto the truck.",
    [["[[[1,3],[2,2],[3,1]],4]", "8"], ["[[[5,10],[2,5],[4,7],[3,9]],10]", "91"]],
    "O(n log n)", "O(1)"
  ],
  [
    "non-decreasing-array", "Non-decreasing Array", "Array", "Greedy", "Medium",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], "bool"],
    "Check if nums could become non-decreasing by modifying at most one element.",
    [["[[4,2,3]]", "true"], ["[[4,2,1]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "queue-reconstruction-by-height", "Queue Reconstruction by Height", "Array", "Greedy", "Medium",
    ["DSA 300"], ["Google"],
    [["people", "int[][]"], "int[][]"],
    "Reconstruct the queue from [h, k] pairs where h is height and k is the number of taller-or-equal people in front.",
    [["[[[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]]", "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]"], ["[[[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]]", "[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]"]],
    "O(n^2)", "O(n)"
  ],

  // 16. Intervals
  [
    "insert-interval", "Insert Interval", "Intervals", "Intervals", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Google", "Meta"],
    [["intervals", "int[][]"], ["newInterval", "int[]"], "int[][]"],
    "Insert newInterval into sorted non-overlapping intervals and merge overlapping intervals if necessary.",
    [["[[[1,3],[6,9]],[2,5]]", "[[1,5],[6,9]]"], ["[[[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8]]", "[[1,2],[3,10],[12,16]]"]],
    "O(n)", "O(n)"
  ],
  [
    "merge-intervals", "Merge Intervals", "Intervals", "Intervals", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Google", "Meta", "Uber"],
    [["intervals", "int[][]"], "int[][]"],
    "Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals.",
    [["[[[1,3],[2,6],[8,10],[15,18]]]", "[[1,6],[8,10],[15,18]]"], ["[[[1,4],[4,5]]]", "[[1,5]]"]],
    "O(n log n)", "O(n)"
  ],
  [
    "non-overlapping-intervals", "Non-overlapping Intervals", "Intervals", "Intervals", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Amazon"],
    [["intervals", "int[][]"], "int"],
    "Return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.",
    [["[[[1,2],[2,3],[3,4],[1,3]]]", "1"], ["[[[1,2],[1,2],[1,2]]]", "2"]],
    "O(n log n)", "O(1)"
  ],
  [
    "meeting-rooms", "Meeting Rooms", "Intervals", "Intervals", "Easy",
    ["Blind 75", "NeetCode 150"], ["Meta", "Google"],
    [["intervals", "int[][]"], "bool"],
    "Given an array of meeting time intervals [start, end], determine if a person could attend all meetings.",
    [["[[[0,30],[5,10],[15,20]]]", "false"], ["[[[7,10],[2,4]]]", "true"]],
    "O(n log n)", "O(1)"
  ],
  [
    "meeting-rooms-ii", "Meeting Rooms II", "Intervals", "Intervals", "Medium",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Google", "Bloomberg"],
    [["intervals", "int[][]"], "int"],
    "Given an array of meeting time intervals [start, end], return the minimum number of conference rooms required.",
    [["[[[0,30],[5,10],[15,20]]]", "2"], ["[[[7,10],[2,4]]]", "1"]],
    "O(n log n)", "O(n)"
  ],
  [
    "minimum-interval-to-include-each-query", "Minimum Interval to Include Each Query", "Intervals", "Intervals", "Hard",
    ["NeetCode 150"], ["Google"],
    [["intervals", "int[][]"], ["queries", "int[]"], "int[]"],
    "For each query q, find the size of the smallest interval [l, r] such that l <= q <= r (or -1).",
    [["[[[1,4],[2,4],[3,6],[4,4]],[2,3,4,5]]", "[3,3,1,4]"], ["[[[2,3],[2,5],[1,8],[20,25]],[2,19,5,22]]", "[2,-1,4,6]"]],
    "O(n log n + q log q)", "O(n)"
  ],
  [
    "summary-ranges", "Summary Ranges", "Intervals", "Intervals", "Easy",
    ["Top Interview"], ["Google"],
    [["nums", "int[]"], "string[]"],
    "Return the smallest sorted list of ranges that cover all the numbers in sorted unique array nums exactly.",
    [["[[0,1,2,4,5,7]]", "[\"0->2\",\"4->5\",\"7\"]"], ["[[0,2,3,4,6,8,9]]", "[\"0\",\"2->4\",\"6\",\"8->9\"]"]],
    "O(n)", "O(1)"
  ],
  [
    "my-calendar-i", "My Calendar I", "Intervals", "Intervals", "Medium",
    ["DSA 300"], ["Google"],
    [["bookings", "int[][]"], "bool[]"],
    "For each booking [start, end), return true if it can be added without causing a double booking.",
    [["[[[10,20],[15,25],[20,30]]]", "[true,false,true]"], ["[[[1,5],[5,10]]]", "[true,true]"]],
    "O(n log n)", "O(n)"
  ],
  [
    "interval-list-intersections", "Interval List Intersections", "Intervals", "Intervals", "Medium",
    ["DSA 300"], ["Meta", "Uber"],
    [["firstList", "int[][]"], ["secondList", "int[][]"], "int[][]"],
    "Return the intersection of two lists of pairwise-disjoint sorted closed intervals.",
    [["[[[0,2],[5,10],[13,23],[24,25]],[[1,5],[8,12],[15,24],[25,26]]]", "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]"], ["[[[1,3],[5,9]],[]]", "[]"]],
    "O(m+n)", "O(m+n)"
  ],
  [
    "employee-free-time", "Employee Free Time", "Intervals", "Intervals", "Hard",
    ["DSA 300"], ["Airbnb", "Google"],
    [["schedule", "int[][]"], "int[][]"],
    "Given flat work intervals [start, end] across employees, return the finite intervals where all employees are free.",
    [["[[[1,2],[5,6],[1,3],[4,10]]]", "[[3,4]]"], ["[[[1,3],[6,7],[2,4],[2,5],[9,12]]]", "[[5,6],[7,9]]"]],
    "O(n log n)", "O(n)"
  ],

  // 17. Math & Geometry
  [
    "happy-number", "Happy Number", "Math", "Math & Geometry", "Easy",
    ["NeetCode 150", "Top Interview"], ["Google", "Airbnb"],
    [["n", "int"], "bool"],
    "A happy number repeatedly replaces the number by the sum of the squares of its digits until it equals 1 (or loops endlessly).",
    [["[19]", "true"], ["[2]", "false"]],
    "O(log n)", "O(1)"
  ],
  [
    "plus-one", "Plus One", "Math", "Math & Geometry", "Easy",
    ["NeetCode 150", "Top Interview"], ["Google"],
    [["digits", "int[]"], "int[]"],
    "Given a large integer represented as an integer array digits, increment the integer by one and return the resulting array.",
    [["[[1,2,3]]", "[1,2,4]"], ["[[9]]", "[1,0]"]],
    "O(n)", "O(1)"
  ],
  [
    "powx-n", "Pow(x, n)", "Math", "Math & Geometry", "Medium",
    ["NeetCode 150", "Top Interview"], ["Meta", "LinkedIn"],
    [["x", "double"], ["n", "int"], "double"],
    "Implement pow(x, n), which calculates x raised to the power n (x^n) using binary exponentiation.",
    [["[2,10]", "1024"], ["[2,-2]", "0.25"]],
    "O(log n)", "O(1)"
  ],
  [
    "multiply-strings", "Multiply Strings", "Math", "Math & Geometry", "Medium",
    ["NeetCode 150"], ["Meta", "Microsoft"],
    [["num1", "string"], ["num2", "string"], "string"],
    "Given two non-negative integers num1 and num2 represented as strings, return their product as a string without BigInteger.",
    [["[\"2\",\"3\"]", "\"6\""], ["[\"123\",\"456\"]", "\"56088\""]],
    "O(m*n)", "O(m+n)"
  ],
  [
    "detect-squares", "Detect Squares", "Math", "Math & Geometry", "Medium",
    ["NeetCode 150"], ["Google"],
    [["points", "int[][]"], ["query", "int[]"], "int"],
    "Given added 2D points and a query point, count the number of ways to form an axis-aligned square with positive area.",
    [["[[[3,10],[11,2],[3,2]],[11,10]]", "1"], ["[[[1,1],[2,2]],[1,2]]", "0"]],
    "O(n)", "O(n)"
  ],
  [
    "palindrome-number", "Palindrome Number", "Math", "Math & Geometry", "Easy",
    ["Top Interview"], ["Amazon", "Apple"],
    [["x", "int"], "bool"],
    "Given an integer x, return true if x is a palindrome integer (reads the same backward as forward).",
    [["[121]", "true"], ["[-121]", "false"], ["[10]", "false"]],
    "O(log10 n)", "O(1)"
  ],
  [
    "factorial-trailing-zeroes", "Factorial Trailing Zeroes", "Math", "Math & Geometry", "Medium",
    ["Top Interview"], ["Bloomberg"],
    [["n", "int"], "int"],
    "Given an integer n, return the number of trailing zeroes in n! in O(log n) time.",
    [["[3]", "0"], ["[5]", "1"], ["[25]", "6"]],
    "O(log5 n)", "O(1)"
  ],
  [
    "max-points-on-a-line", "Max Points on a Line", "Math", "Math & Geometry", "Hard",
    ["Top Interview"], ["LinkedIn", "Google"],
    [["points", "int[][]"], "int"],
    "Given an array of points on the X-Y plane, return the maximum number of points that lie on the same straight line.",
    [["[[[1,1],[2,2],[3,3]]]", "3"], ["[[[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]]", "4"]],
    "O(n^2)", "O(n)"
  ],
  [
    "roman-to-integer", "Roman to Integer", "Math", "Math & Geometry", "Easy",
    ["Top Interview"], ["Amazon", "Microsoft"],
    [["s", "string"], "int"],
    "Given a roman numeral string s, convert it to an integer.",
    [["[\"III\"]", "3"], ["[\"MCMXCIV\"]", "1994"]],
    "O(n)", "O(1)"
  ],
  [
    "integer-to-roman", "Integer to Roman", "Math", "Math & Geometry", "Medium",
    ["Top Interview"], ["Amazon", "Apple"],
    [["num", "int"], "string"],
    "Given an integer num (1 <= num <= 3999), convert it to a roman numeral.",
    [["[3]", "\"III\""], ["[1994]", "\"MCMXCIV\""]],
    "O(1)", "O(1)"
  ],
  [
    "reverse-integer", "Reverse Integer", "Math", "Math & Geometry", "Medium",
    ["DSA 300"], ["Apple", "Amazon"],
    [["x", "int"], "int"],
    "Given a signed 32-bit integer x, return x with its digits reversed, or 0 if reversing causes 32-bit signed overflow.",
    [["[123]", "321"], ["[-123]", "-321"], ["[120]", "21"]],
    "O(log10 n)", "O(1)"
  ],
  [
    "count-primes", "Count Primes", "Math", "Math & Geometry", "Medium",
    ["DSA 300"], ["Microsoft", "Amazon"],
    [["n", "int"], "int"],
    "Given an integer n, return the number of prime numbers that are strictly less than n (Sieve of Eratosthenes).",
    [["[10]", "4"], ["[0]", "0"], ["[1]", "0"]],
    "O(n log log n)", "O(n)"
  ],
  [
    "excel-sheet-column-number", "Excel Sheet Column Number", "Math", "Math & Geometry", "Easy",
    ["DSA 300"], ["Microsoft"],
    [["columnTitle", "string"], "int"],
    "Given a string columnTitle representing an Excel column title (e.g., \"AB\"), return its corresponding column number.",
    [["[\"A\"]", "1"], ["[\"AB\"]", "28"], ["[\"ZY\"]", "701"]],
    "O(n)", "O(1)"
  ],
  [
    "zigzag-conversion", "Zigzag Conversion", "String", "Math & Geometry", "Medium",
    ["Top Interview"], ["PayPal", "Amazon"],
    [["s", "string"], ["numRows", "int"], "string"],
    "Write string s in a zigzag pattern on numRows rows and read line by line.",
    [["[\"PAYPALISHIRING\",3]", "\"PAHNAPLSIIGYIR\""], ["[\"PAYPALISHIRING\",4]", "\"PINALSIGYAHRPI\""]],
    "O(n)", "O(n)"
  ],
  [
    "integer-to-english-words", "Integer to English Words", "String", "Math & Geometry", "Hard",
    ["DSA 300"], ["Meta", "Microsoft"],
    [["num", "int"], "string"],
    "Convert a non-negative integer num to its English words representation.",
    [["[123]", "\"One Hundred Twenty Three\""], ["[12345]", "\"Twelve Thousand Three Hundred Forty Five\""]],
    "O(1)", "O(1)"
  ],

  // 18. Bit Manipulation
  [
    "single-number", "Single Number", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], "int"],
    "Every element in nums appears twice except for one. Find that single one in O(n) time and O(1) extra space.",
    [["[[2,2,1]]", "1"], ["[[4,1,2,1,2]]", "4"]],
    "O(n)", "O(1)"
  ],
  [
    "number-of-1-bits", "Number of 1 Bits", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Apple", "Microsoft"],
    [["n", "int"], "int"],
    "Write a function that takes a positive integer n and returns the number of set bits (Hamming weight).",
    [["[11]", "3"], ["[128]", "1"]],
    "O(1)", "O(1)"
  ],
  [
    "counting-bits", "Counting Bits", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["Blind 75", "NeetCode 150"], ["Google"],
    [["n", "int"], "int[]"],
    "Given an integer n, return an array ans of length n + 1 such that ans[i] is the number of 1's in the binary representation of i.",
    [["[2]", "[0,1,1]"], ["[5]", "[0,1,1,2,1,2]"]],
    "O(n)", "O(n)"
  ],
  [
    "reverse-bits", "Reverse Bits", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Apple", "Airbnb"],
    [["n", "int"], "int"],
    "Reverse bits of a given 32 bits unsigned integer.",
    [["[43261596]", "964176192"], ["[0]", "0"]],
    "O(1)", "O(1)"
  ],
  [
    "missing-number", "Missing Number", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Microsoft"],
    [["nums", "int[]"], "int"],
    "Given an array nums containing n distinct numbers in the range [0, n], return the only number missing from the array.",
    [["[[3,0,1]]", "2"], ["[[9,6,4,2,3,5,7,0,1]]", "8"]],
    "O(n)", "O(1)"
  ],
  [
    "sum-of-two-integers", "Sum of Two Integers", "Bit Manipulation", "Bit Manipulation", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta"],
    [["a", "int"], ["b", "int"], "int"],
    "Given two integers a and b, return the sum of the two integers without using the operators + and -.",
    [["[1,2]", "3"], ["[2,3]", "5"]],
    "O(1)", "O(1)"
  ],
  [
    "bitwise-and-of-numbers-range", "Bitwise AND of Numbers Range", "Bit Manipulation", "Bit Manipulation", "Medium",
    ["Top Interview"], ["Google"],
    [["left", "int"], ["right", "int"], "int"],
    "Given two integers left and right representing the range [left, right], return the bitwise AND of all numbers in this range.",
    [["[5,7]", "4"], ["[0,0]", "0"]],
    "O(1)", "O(1)"
  ],
  [
    "single-number-ii", "Single Number II", "Bit Manipulation", "Bit Manipulation", "Medium",
    ["Top Interview"], ["Google"],
    [["nums", "int[]"], "int"],
    "Every element in nums appears three times except for one, which appears exactly once. Find that single one in O(1) space.",
    [["[[2,2,3,2]]", "3"], ["[[0,1,0,1,0,1,99]]", "99"]],
    "O(n)", "O(1)"
  ],
  [
    "single-number-iii", "Single Number III", "Bit Manipulation", "Bit Manipulation", "Medium",
    ["DSA 300"], ["Amazon"],
    [["nums", "int[]"], "int[]"],
    "Exactly two elements appear only once and all other elements appear twice. Find the two single elements in O(1) space.",
    [["[[1,2,1,3,2,5]]", "[3,5]"], ["[[-1,0]]", "[-1,0]"]],
    "O(n)", "O(1)"
  ],
  [
    "power-of-two", "Power of Two", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["DSA 300"], ["Google"],
    [["n", "int"], "bool"],
    "Given an integer n, return true if it is a power of two, otherwise return false.",
    [["[1]", "true"], ["[16]", "true"], ["[3]", "false"]],
    "O(1)", "O(1)"
  ],
  [
    "minimum-bit-flips-to-convert-number", "Minimum Bit Flips to Convert Number", "Bit Manipulation", "Bit Manipulation", "Easy",
    ["DSA 300"], ["Google"],
    [["start", "int"], ["goal", "int"], "int"],
    "Return the minimum number of bit flips to convert integer start to integer goal.",
    [["[10,7]", "3"], ["[3,4]", "3"]],
    "O(1)", "O(1)"
  ],
  [
    "divide-two-integers", "Divide Two Integers", "Bit Manipulation", "Bit Manipulation", "Medium",
    ["DSA 300"], ["Meta"],
    [["dividend", "int"], ["divisor", "int"], "int"],
    "Divide two integers without using multiplication, division, and mod operator, truncating toward zero.",
    [["[10,3]", "3"], ["[7,-3]", "-2"]],
    "O(log n)", "O(1)"
  ]
];

// Part 1: Patterns 1–9 (~170 essential LeetCode problems with descriptions, parameter specs, and test cases)
// Row format:
// [slug, title, category, pattern, difficulty, sheets, companies, paramsSpec, description, testCases, optimalTime, optimalSpace]
// paramsSpec: [ [paramName, paramType], ..., returnType ]
// Supported types: "int", "double", "bool", "string", "int[]", "int[][]", "string[]", "char[][]", "ListNode", "TreeNode"

export const DSA_PART_1 = [
  // 1. Arrays & Hashing
  [
    "two-sum", "Two Sum", "Array", "Arrays & Hashing", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "Meta"],
    [["nums", "int[]"], ["target", "int"], "int[]"],
    "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume each input has exactly one solution.",
    [["[[2,7,11,15],9]", "[0,1]"], ["[[3,2,4],6]", "[1,2]"], ["[[3,3],6]", "[0,1]"]],
    "O(n)", "O(n)"
  ],
  [
    "contains-duplicate", "Contains Duplicate", "Array", "Arrays & Hashing", "Easy",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Apple"],
    [["nums", "int[]"], "bool"],
    "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    [["[[1,2,3,1]]", "true"], ["[[1,2,3,4]]", "false"]],
    "O(n)", "O(n)"
  ],
  [
    "valid-anagram", "Valid Anagram", "String", "Arrays & Hashing", "Easy",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Bloomberg"],
    [["s", "string"], ["t", "string"], "bool"],
    "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    [["[\"anagram\",\"nagaram\"]", "true"], ["[\"rat\",\"car\"]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "group-anagrams", "Group Anagrams", "String", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Meta"],
    [["strs", "string[]"], "string[][]"],
    "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    [["[[\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]]", "[[\"eat\",\"tea\",\"ate\"],[\"tan\",\"nat\"],[\"bat\"]]"], ["[[\"\"]]", "[[\"\"]]"]],
    "O(n * k)", "O(n * k)"
  ],
  [
    "top-k-frequent-elements", "Top K Frequent Elements", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Amazon"],
    [["nums", "int[]"], ["k", "int"], "int[]"],
    "Given an integer array nums and an integer k, return the k most frequent elements.",
    [["[[1,1,1,2,2,3],2]", "[1,2]"], ["[[1],1]", "[1]"]],
    "O(n)", "O(n)"
  ],
  [
    "product-of-array-except-self", "Product of Array Except Self", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["nums", "int[]"], "int[]"],
    "Given an integer array nums, return an array answer such that answer[i] equals the product of all elements of nums except nums[i], without using division.",
    [["[[1,2,3,4]]", "[24,12,8,6]"], ["[[-1,1,0,-3,3]]", "[0,0,9,0,0]"]],
    "O(n)", "O(1)"
  ],
  [
    "valid-sudoku", "Valid Sudoku", "Array", "Arrays & Hashing", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Apple"],
    [["board", "string[][]"], "bool"],
    "Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to row, column, and 3x3 sub-box rules.",
    [["[[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]]", "true"], ["[[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]]", "false"]],
    "O(1)", "O(1)"
  ],
  [
    "longest-consecutive-sequence", "Longest Consecutive Sequence", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Amazon"],
    [["nums", "int[]"], "int"],
    "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.",
    [["[[100,4,200,1,3,2]]", "4"], ["[[0,3,7,2,5,8,4,6,0,1]]", "9"]],
    "O(n)", "O(n)"
  ],
  [
    "encode-and-decode-strings", "Encode and Decode Strings", "String", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Meta"],
    [["strs", "string[]"], "string[]"],
    "Design an algorithm to encode a list of strings to a single string and decode it back to the original list of strings.",
    [["[[\"lint\",\"code\",\"love\",\"you\"]]", "[\"lint\",\"code\",\"love\",\"you\"]"], ["[[\"we\",\"say\",\":\",\"yes\"]]", "[\"we\",\"say\",\":\",\"yes\"]"]],
    "O(n)", "O(1)"
  ],
  [
    "subarray-sum-equals-k", "Subarray Sum Equals K", "Array", "Arrays & Hashing", "Medium",
    ["Top Interview"], ["Meta", "Google"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Given an array of integers nums and an integer k, return the total number of contiguous subarrays whose sum equals to k.",
    [["[[1,1,1],2]", "2"], ["[[1,2,3],3]", "2"]],
    "O(n)", "O(n)"
  ],
  [
    "majority-element", "Majority Element", "Array", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], "int"],
    "Given an array nums of size n, return the majority element that appears more than floor(n / 2) times.",
    [["[[3,2,3]]", "3"], ["[[2,2,1,1,1,2,2]]", "2"]],
    "O(n)", "O(1)"
  ],
  [
    "majority-element-ii", "Majority Element II", "Array", "Arrays & Hashing", "Medium",
    ["Top Interview"], ["Google", "Microsoft"],
    [["nums", "int[]"], "int[]"],
    "Given an integer array of size n, find all elements that appear more than floor(n / 3) times.",
    [["[[3,2,3]]", "[3]"], ["[[1,2]]", "[1,2]"]],
    "O(n)", "O(1)"
  ],
  [
    "find-all-numbers-disappeared-in-an-array", "Find All Numbers Disappeared in an Array", "Array", "Arrays & Hashing", "Easy",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], "int[]"],
    "Given an array nums of n integers where nums[i] is in [1, n], return an array of all integers in [1, n] that do not appear in nums.",
    [["[[4,3,2,7,8,2,3,1]]", "[5,6]"], ["[[1,1]]", "[2]"]],
    "O(n)", "O(1)"
  ],
  [
    "find-the-duplicate-number", "Find the Duplicate Number", "Array", "Arrays & Hashing", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["nums", "int[]"], "int"],
    "Given an array of integers nums containing n + 1 integers where each integer is in [1, n], return the single repeated number without modifying nums.",
    [["[[1,3,4,2,2]]", "2"], ["[[3,1,3,4,2]]", "3"]],
    "O(n)", "O(1)"
  ],
  [
    "first-missing-positive", "First Missing Positive", "Array", "Arrays & Hashing", "Hard",
    ["Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], "int"],
    "Given an unsorted integer array nums, return the smallest positive integer that is not present in nums, in O(n) time and O(1) auxiliary space.",
    [["[[1,2,0]]", "3"], ["[[3,4,-1,1]]", "2"]],
    "O(n)", "O(1)"
  ],
  [
    "set-matrix-zeroes", "Set Matrix Zeroes", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150"], ["Microsoft", "Amazon"],
    [["matrix", "int[][]"], "int[][]"],
    "Given an m x n integer matrix, if an element is 0, set its entire row and column to 0's in-place and return the matrix.",
    [["[[[1,1,1],[1,0,1],[1,1,1]]]", "[[1,0,1],[0,0,0],[1,0,1]]"], ["[[[0,1,2,0],[3,4,5,2],[1,3,1,5]]]", "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]"]],
    "O(m*n)", "O(1)"
  ],
  [
    "spiral-matrix", "Spiral Matrix", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Microsoft", "Google"],
    [["matrix", "int[][]"], "int[]"],
    "Given an m x n matrix, return all elements of the matrix in spiral order.",
    [["[[[1,2,3],[4,5,6],[7,8,9]]]", "[1,2,3,6,9,8,7,4,5]"], ["[[[1,2,3,4],[5,6,7,8],[9,10,11,12]]]", "[1,2,3,4,8,12,11,10,9,5,6,7]"]],
    "O(m*n)", "O(1)"
  ],
  [
    "rotate-image", "Rotate Image", "Array", "Arrays & Hashing", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["matrix", "int[][]"], "int[][]"],
    "Given an n x n 2D matrix representing an image, rotate the image by 90 degrees clockwise in-place and return it.",
    [["[[[1,2,3],[4,5,6],[7,8,9]]]", "[[7,4,1],[8,5,2],[9,6,3]]"], ["[[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]]", "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]"]],
    "O(n^2)", "O(1)"
  ],
  [
    "next-permutation", "Next Permutation", "Array", "Arrays & Hashing", "Medium",
    ["Top Interview"], ["Google", "Meta"],
    [["nums", "int[]"], "int[]"],
    "Rearrange nums into the lexicographically next greater permutation of numbers. If impossible, rearrange as the lowest possible order.",
    [["[[1,2,3]]", "[1,3,2]"], ["[[3,2,1]]", "[1,2,3]"]],
    "O(n)", "O(1)"
  ],
  [
    "pascals-triangle", "Pascal's Triangle", "Array", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Amazon", "Apple"],
    [["numRows", "int"], "int[][]"],
    "Given an integer numRows, return the first numRows of Pascal's triangle.",
    [["[5]", "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]"], ["[1]", "[[1]]"]],
    "O(n^2)", "O(n^2)"
  ],
  [
    "merge-sorted-array", "Merge Sorted Array", "Array", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["nums1", "int[]"], ["m", "int"], ["nums2", "int[]"], ["n", "int"], "int[]"],
    "Merge nums2 into nums1 as one sorted array and return the merged array.",
    [["[[1,2,3,0,0,0],3,[2,5,6],3]", "[1,2,2,3,5,6]"], ["[[1],1,[],0]", "[1]"]],
    "O(m+n)", "O(1)"
  ],
  [
    "remove-duplicates-from-sorted-array", "Remove Duplicates from Sorted Array", "Array", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Meta", "Amazon"],
    [["nums", "int[]"], "int"],
    "Given a sorted integer array nums, remove duplicates in-place and return the number of unique elements k.",
    [["[[1,1,2]]", "2"], ["[[0,0,1,1,1,2,2,3,3,4]]", "5"]],
    "O(n)", "O(1)"
  ],
  [
    "longest-common-prefix", "Longest Common Prefix", "String", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Google", "Amazon"],
    [["strs", "string[]"], "string"],
    "Write a function to find the longest common prefix string amongst an array of strings. Return \"\" if there is no common prefix.",
    [["[[\"flower\",\"flow\",\"flight\"]]", "\"fl\""], ["[[\"dog\",\"racecar\",\"car\"]]", "\"\""]],
    "O(S)", "O(1)"
  ],
  [
    "isomorphic-strings", "Isomorphic Strings", "String", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["LinkedIn", "Google"],
    [["s", "string"], ["t", "string"], "bool"],
    "Given two strings s and t, determine if they are isomorphic (characters in s can be replaced one-to-one to get t).",
    [["[\"egg\",\"add\"]", "true"], ["[\"foo\",\"bar\"]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "word-pattern", "Word Pattern", "String", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Dropbox", "Uber"],
    [["pattern", "string"], ["s", "string"], "bool"],
    "Given a pattern and a string s, find if s follows the same bijection pattern.",
    [["[\"abba\",\"dog cat cat dog\"]", "true"], ["[\"abba\",\"dog cat cat fish\"]", "false"]],
    "O(n)", "O(n)"
  ],
  [
    "ransom-note", "Ransom Note", "String", "Arrays & Hashing", "Easy",
    ["Top Interview"], ["Amazon", "Meta"],
    [["ransomNote", "string"], ["magazine", "string"], "bool"],
    "Return true if ransomNote can be constructed by using the letters from magazine (each used at most once), and false otherwise.",
    [["[\"a\",\"b\"]", "false"], ["[\"aa\",\"aab\"]", "true"]],
    "O(m+n)", "O(1)"
  ],
  [
    "text-justification", "Text Justification", "String", "Arrays & Hashing", "Hard",
    ["Top Interview"], ["Google", "LinkedIn"],
    [["words", "string[]"], ["maxWidth", "int"], "string[]"],
    "Format the text such that each line has exactly maxWidth characters and is fully (left and right) justified.",
    [["[[\"This\",\"is\",\"an\",\"example\",\"of\",\"text\",\"justification.\"],16]", "[\"This    is    an\",\"example  of text\",\"justification.  \"]"], ["[[\"What\",\"must\",\"be\",\"acknowledgment\",\"shall\",\"be\"],16]", "[\"What   must   be\",\"acknowledgment  \",\"shall be        \"]"]],
    "O(n)", "O(n)"
  ],
  [
    "design-hashmap", "Design HashMap", "Array", "Arrays & Hashing", "Easy",
    ["DSA 300"], ["Microsoft", "Amazon"],
    [["ops", "string[]"], ["vals", "int[][]"], "int[]"],
    "Design a HashMap without using any built-in hash table libraries supporting put(key, value), get(key), and remove(key).",
    [["[[\"put\",\"put\",\"get\",\"get\",\"put\",\"get\"],[[1,1],[2,2],[1],[3],[2,1],[2]]]", "[1,-1,1]"], ["[[\"put\",\"get\",\"remove\",\"get\"],[[5,10],[5],[5],[5]]]", "[10,-1]"]],
    "O(1)", "O(n)"
  ],
  [
    "design-hashset", "Design HashSet", "Array", "Arrays & Hashing", "Easy",
    ["DSA 300"], ["Google"],
    [["ops", "string[]"], ["vals", "int[]"], "bool[]"],
    "Design a HashSet without using any built-in hash table libraries supporting add(key), contains(key), and remove(key).",
    [["[[\"add\",\"add\",\"contains\",\"contains\",\"remove\",\"contains\"],[1,2,1,3,2,2]]", "[true,false,false]"], ["[[\"add\",\"contains\"],[7,7]]", "[true]"]],
    "O(1)", "O(n)"
  ],
  [
    "insert-delete-getrandom-o1", "Insert Delete GetRandom O(1)", "Array", "Arrays & Hashing", "Medium",
    ["Top Interview"], ["Meta", "Bloomberg", "Uber"],
    [["nums", "int[]"], "bool"],
    "Implement the RandomizedSet class supporting insert(val), remove(val), and getRandom() in average O(1) time.",
    [["[[1,2,3]]", "true"], ["[[4,5]]", "true"]],
    "O(1)", "O(n)"
  ],
  [
    "h-index", "H-Index", "Array", "Arrays & Hashing", "Medium",
    ["Top Interview"], ["Google", "Meta"],
    [["citations", "int[]"], "int"],
    "Given an array of integers citations where citations[i] is the number of citations for the ith paper, return the researcher's h-index.",
    [["[[3,0,6,1,5]]", "3"], ["[[1,3,1]]", "1"]],
    "O(n)", "O(n)"
  ],
  [
    "count-and-say", "Count and Say", "String", "Arrays & Hashing", "Medium",
    ["DSA 300"], ["Meta"],
    [["n", "int"], "string"],
    "The count-and-say sequence is defined recursively by run-length encoding the previous term starting from \"1\". Return the nth term.",
    [["[1]", "\"1\""], ["[4]", "\"1211\""]],
    "O(2^n)", "O(2^n)"
  ],
  [
    "string-to-integer-atoi", "String to Integer (atoi)", "String", "Arrays & Hashing", "Medium",
    ["DSA 300"], ["Meta", "Microsoft"],
    [["s", "string"], "int"],
    "Implement myAtoi(string s) which converts a string to a 32-bit signed integer, handling whitespace, signs, and clamping overflow.",
    [["[\"42\"]", "42"], ["[\"   -42\"]", "-42"], ["[\"4193 with words\"]", "4193"]],
    "O(n)", "O(1)"
  ],

  // 2. Two Pointers
  [
    "valid-palindrome", "Valid Palindrome", "String", "Two Pointers", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Microsoft"],
    [["s", "string"], "bool"],
    "A phrase is a palindrome if, after converting all uppercase letters into lowercase and removing non-alphanumeric characters, it reads the same forward and backward.",
    [["[\"A man, a plan, a canal: Panama\"]", "true"], ["[\"race a car\"]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "two-sum-ii-input-array-is-sorted", "Two Sum II - Input Array Is Sorted", "Array", "Two Pointers", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Apple"],
    [["numbers", "int[]"], ["target", "int"], "int[]"],
    "Given a 1-indexed sorted array numbers, find two numbers such that they add up to target and return [index1, index2].",
    [["[[2,7,11,15],9]", "[1,2]"], ["[[2,3,4],6]", "[1,3]"]],
    "O(n)", "O(1)"
  ],
  [
    "3sum", "3Sum", "Array", "Two Pointers", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Amazon", "Google"],
    [["nums", "int[]"], "int[][]"],
    "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i != j != k and their sum equals 0.",
    [["[[-1,0,1,2,-1,-4]]", "[[-1,-1,2],[-1,0,1]]"], ["[[0,1,1]]", "[]"]],
    "O(n^2)", "O(1)"
  ],
  [
    "4sum", "4Sum", "Array", "Two Pointers", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["nums", "int[]"], ["target", "int"], "int[][]"],
    "Given an array nums of n integers, return all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] that sum to target.",
    [["[[1,0,-1,0,-2,2],0]", "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]"], ["[[2,2,2,2,2],8]", "[[2,2,2,2]]"]],
    "O(n^3)", "O(1)"
  ],
  [
    "container-with-most-water", "Container With Most Water", "Array", "Two Pointers", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["height", "int[]"], "int"],
    "Find two lines in height that together with the x-axis form a container that holds the maximum amount of water.",
    [["[[1,8,6,2,5,4,8,3,7]]", "49"], ["[[1,1]]", "1"]],
    "O(n)", "O(1)"
  ],
  [
    "trapping-rain-water", "Trapping Rain Water", "Array", "Two Pointers", "Hard",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google", "Goldman Sachs"],
    [["height", "int[]"], "int"],
    "Given n non-negative integers representing an elevation map where width of each bar is 1, compute how much water it can trap after raining.",
    [["[[0,1,0,2,1,0,1,3,2,1,2,1]]", "6"], ["[[4,2,0,3,2,5]]", "9"]],
    "O(n)", "O(1)"
  ],
  [
    "move-zeroes", "Move Zeroes", "Array", "Two Pointers", "Easy",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["nums", "int[]"], "int[]"],
    "Move all 0's to the end of nums while maintaining the relative order of the non-zero elements, and return nums.",
    [["[[0,1,0,3,12]]", "[1,3,12,0,0]"], ["[[0]]", "[0]"]],
    "O(n)", "O(1)"
  ],
  [
    "sort-colors", "Sort Colors", "Array", "Two Pointers", "Medium",
    ["Top Interview"], ["Microsoft", "Amazon"],
    [["nums", "int[]"], "int[]"],
    "Given an array nums with n objects colored red (0), white (1), or blue (2), sort them in-place using Dutch National Flag.",
    [["[[2,0,2,1,1,0]]", "[0,0,1,1,2,2]"], ["[[2,0,1]]", "[0,1,2]"]],
    "O(n)", "O(1)"
  ],
  [
    "squares-of-a-sorted-array", "Squares of a Sorted Array", "Array", "Two Pointers", "Easy",
    ["DSA 300"], ["Meta", "Google"],
    [["nums", "int[]"], "int[]"],
    "Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
    [["[[-4,-1,0,3,10]]", "[0,1,9,16,100]"], ["[[-7,-3,2,3,11]]", "[4,9,9,49,121]"]],
    "O(n)", "O(n)"
  ],
  [
    "valid-palindrome-ii", "Valid Palindrome II", "String", "Two Pointers", "Easy",
    ["DSA 300"], ["Meta"],
    [["s", "string"], "bool"],
    "Given a string s, return true if the s can be palindrome after deleting at most one character from it.",
    [["[\"aba\"]", "true"], ["[\"abca\"]", "true"], ["[\"abc\"]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "reverse-string", "Reverse String", "String", "Two Pointers", "Easy",
    ["DSA 300"], ["Amazon", "Apple"],
    [["s", "string[]"], "string[]"],
    "Write a function that reverses an array of characters in-place with O(1) extra memory and returns it.",
    [["[[\"h\",\"e\",\"l\",\"l\",\"o\"]]", "[\"o\",\"l\",\"l\",\"e\",\"h\"]"], ["[[\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"]]", "[\"h\",\"a\",\"n\",\"n\",\"a\",\"H\"]"]],
    "O(n)", "O(1)"
  ],
  [
    "reverse-words-in-a-string", "Reverse Words in a String", "String", "Two Pointers", "Medium",
    ["Top Interview"], ["Microsoft", "Amazon"],
    [["s", "string"], "string"],
    "Given an input string s, reverse the order of the words with single spaces separating them and no leading/trailing spaces.",
    [["[\"the sky is blue\"]", "\"blue is sky the\""], ["[\"  hello world  \"]", "\"world hello\""]],
    "O(n)", "O(n)"
  ],
  [
    "remove-element", "Remove Element", "Array", "Two Pointers", "Easy",
    ["Top Interview"], ["Google"],
    [["nums", "int[]"], ["val", "int"], "int"],
    "Remove all occurrences of val in nums in-place and return the number of elements in nums not equal to val.",
    [["[[3,2,2,3],3]", "2"], ["[[0,1,2,2,3,0,4,2],2]", "5"]],
    "O(n)", "O(1)"
  ],
  [
    "boats-to-save-people", "Boats to Save People", "Array", "Two Pointers", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["people", "int[]"], ["limit", "int"], "int"],
    "Each boat carries at most two people whose combined weight is at most limit. Return the minimum number of boats to carry everyone.",
    [["[[1,2],3]", "1"], ["[[3,2,2,1],3]", "3"]],
    "O(n log n)", "O(1)"
  ],
  [
    "bag-of-tokens", "Bag of Tokens", "Array", "Two Pointers", "Medium",
    ["DSA 300"], ["Google"],
    [["tokens", "int[]"], ["power", "int"], "int"],
    "Maximize your score by playing tokens face-up (spend tokens[i] power, +1 score) or face-down (spend 1 score, +tokens[i] power).",
    [["[[100],50]", "0"], ["[[100,200,300,400],200]", "2"]],
    "O(n log n)", "O(1)"
  ],
  [
    "3sum-closest", "3Sum Closest", "Array", "Two Pointers", "Medium",
    ["DSA 300"], ["Meta", "Amazon"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Find three integers in nums such that the sum is closest to target, and return the sum of the three integers.",
    [["[[-1,2,1,-4],1]", "2"], ["[[0,0,0],1]", "0"]],
    "O(n^2)", "O(1)"
  ],
  [
    "partition-labels", "Partition Labels", "String", "Two Pointers", "Medium",
    ["NeetCode 150"], ["Amazon"],
    [["s", "string"], "int[]"],
    "Partition string s into as many parts as possible so that each letter appears in at most one part, returning a list of part sizes.",
    [["[\"ababcbacadefegdehijhklij\"]", "[9,7,8]"], ["[\"eccbbbbdec\"]", "[10]"]],
    "O(n)", "O(1)"
  ],
  [
    "rotate-array", "Rotate Array", "Array", "Two Pointers", "Medium",
    ["Top Interview"], ["Microsoft", "Amazon"],
    [["nums", "int[]"], ["k", "int"], "int[]"],
    "Given an integer array nums, rotate the array to the right by k steps and return it.",
    [["[[1,2,3,4,5,6,7],3]", "[5,6,7,1,2,3,4]"], ["[[-1,-100,3,99],2]", "[3,99,-1,-100]"]],
    "O(n)", "O(1)"
  ],

  // 3. Sliding Window
  [
    "best-time-to-buy-and-sell-stock", "Best Time to Buy and Sell Stock", "Array", "Sliding Window", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft", "Goldman Sachs"],
    [["prices", "int[]"], "int"],
    "You are given an array prices where prices[i] is the price of a stock on day i. Return the maximum profit from one buy and one sell.",
    [["[[7,1,5,3,6,4]]", "5"], ["[[7,6,4,3,1]]", "0"]],
    "O(n)", "O(1)"
  ],
  [
    "longest-substring-without-repeating-characters", "Longest Substring Without Repeating Characters", "String", "Sliding Window", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "PhonePe"],
    [["s", "string"], "int"],
    "Given a string s, find the length of the longest substring without repeating characters.",
    [["[\"abcabcbb\"]", "3"], ["[\"bbbbb\"]", "1"], ["[\"pwwkew\"]", "3"]],
    "O(n)", "O(min(n,m))"
  ],
  [
    "longest-repeating-character-replacement", "Longest Repeating Character Replacement", "String", "Sliding Window", "Medium",
    ["Blind 75", "NeetCode 150"], ["Google", "Amazon"],
    [["s", "string"], ["k", "int"], "int"],
    "You can choose any character in s and replace it up to k times. Return the length of the longest substring containing the same letter.",
    [["[\"ABAB\",2]", "4"], ["[\"AABABBA\",1]", "4"]],
    "O(n)", "O(1)"
  ],
  [
    "permutation-in-string", "Permutation in String", "String", "Sliding Window", "Medium",
    ["NeetCode 150"], ["Microsoft", "Meta"],
    [["s1", "string"], ["s2", "string"], "bool"],
    "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.",
    [["[\"ab\",\"eidbaooo\"]", "true"], ["[\"ab\",\"eidboaoo\"]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "minimum-window-substring", "Minimum Window Substring", "String", "Sliding Window", "Hard",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Google", "Uber"],
    [["s", "string"], ["t", "string"], "string"],
    "Given two strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included.",
    [["[\"ADOBECODEBANC\",\"ABC\"]", "\"BANC\""], ["[\"a\",\"a\"]", "\"a\""]],
    "O(m+n)", "O(1)"
  ],
  [
    "sliding-window-maximum", "Sliding Window Maximum", "Array", "Sliding Window", "Hard",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], ["k", "int"], "int[]"],
    "Return an array of the maximum value in each sliding window of size k moving from left to right across nums.",
    [["[[1,3,-1,-3,5,3,6,7],3]", "[3,3,5,5,6,7]"], ["[[1],1]", "[1]"]],
    "O(n)", "O(k)"
  ],
  [
    "minimum-size-subarray-sum", "Minimum Size Subarray Sum", "Array", "Sliding Window", "Medium",
    ["Top Interview"], ["Meta", "Google"],
    [["target", "int"], ["nums", "int[]"], "int"],
    "Return the minimal length of a contiguous subarray whose sum is greater than or equal to target. Return 0 if none exists.",
    [["[7,[2,3,1,2,4,3]]", "2"], ["[4,[1,4,4]]", "1"]],
    "O(n)", "O(1)"
  ],
  [
    "fruit-into-baskets", "Fruit Into Baskets", "Array", "Sliding Window", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["fruits", "int[]"], "int"],
    "Return the maximum number of fruits you can pick in a contiguous subarray containing at most 2 distinct fruit types.",
    [["[[1,2,1]]", "3"], ["[[1,2,3,2,2]]", "4"]],
    "O(n)", "O(1)"
  ],
  [
    "max-consecutive-ones-iii", "Max Consecutive Ones III", "Array", "Sliding Window", "Medium",
    ["DSA 300"], ["Meta", "Google"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Given a binary array nums and an integer k, return the maximum number of consecutive 1's if you can flip at most k 0's.",
    [["[[1,1,1,0,0,0,1,1,1,1,0],2]", "6"], ["[[0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1],3]", "10"]],
    "O(n)", "O(1)"
  ],
  [
    "find-all-anagrams-in-a-string", "Find All Anagrams in a String", "String", "Sliding Window", "Medium",
    ["DSA 300"], ["Amazon", "Meta"],
    [["s", "string"], ["p", "string"], "int[]"],
    "Given two strings s and p, return an array of all the start indices of p's anagrams in s.",
    [["[\"cbaebabacd\",\"abc\"]", "[0,6]"], ["[\"abab\",\"ab\"]", "[0,1,2]"]],
    "O(n)", "O(1)"
  ],
  [
    "substring-with-concatenation-of-all-words", "Substring with Concatenation of All Words", "String", "Sliding Window", "Hard",
    ["Top Interview"], ["Google"],
    [["s", "string"], ["words", "string[]"], "int[]"],
    "Return all starting indices of substring(s) in s that is a concatenation of each word in words exactly once, in any order.",
    [["[\"barfoothefoobarman\",[\"foo\",\"bar\"]]", "[0,9]"], ["[\"wordgoodgoodgoodbestword\",[\"word\",\"good\",\"best\",\"word\"]]", "[]"]],
    "O(n * w)", "O(m)"
  ],
  [
    "longest-subarray-of-1s-after-deleting-one-element", "Longest Subarray of 1's After Deleting One Element", "Array", "Sliding Window", "Medium",
    ["DSA 300"], ["Google", "Yandex"],
    [["nums", "int[]"], "int"],
    "Given a binary array nums, delete one element from it and return the size of the longest non-empty subarray containing only 1's.",
    [["[[1,1,0,1]]", "3"], ["[[0,1,1,1,0,1,1,0,1]]", "5"]],
    "O(n)", "O(1)"
  ],
  [
    "frequency-of-the-most-frequent-element", "Frequency of the Most Frequent Element", "Array", "Sliding Window", "Medium",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "You may increment elements of nums at most k times total. Return the maximum possible frequency of an element.",
    [["[[1,2,4],5]", "3"], ["[[1,4,8,13],5]", "2"]],
    "O(n log n)", "O(1)"
  ],
  [
    "maximum-average-subarray-i", "Maximum Average Subarray I", "Array", "Sliding Window", "Easy",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], ["k", "int"], "double"],
    "Find a contiguous subarray whose length is equal to k that has the maximum average value and return this value.",
    [["[[1,12,-5,-6,50,3],4]", "12.75"], ["[[5],1]", "5"]],
    "O(n)", "O(1)"
  ],
  [
    "subarrays-with-k-different-integers", "Subarrays with K Different Integers", "Array", "Sliding Window", "Hard",
    ["DSA 300"], ["Amazon"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Return the number of good subarrays of nums where the number of different integers in that subarray is exactly k.",
    [["[[1,2,1,2,3],2]", "7"], ["[[1,2,1,3,4],3]", "3"]],
    "O(n)", "O(n)"
  ],
  [
    "count-number-of-nice-subarrays", "Count Number of Nice Subarrays", "Array", "Sliding Window", "Medium",
    ["DSA 300"], ["Uber"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Given an array of integers nums and an integer k, return the number of contiguous subarrays that have exactly k odd numbers.",
    [["[[1,1,2,1,1],3]", "2"], ["[[2,4,6],1]", "0"]],
    "O(n)", "O(1)"
  ],

  // 4. Stack & Monotonic Stack
  [
    "valid-parentheses", "Valid Parentheses", "Stack", "Stack & Monotonic Stack", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "Meta"],
    [["s", "string"], "bool"],
    "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    [["[\"()[]{}\"]", "true"], ["[\"(]\"]", "false"], ["[\"([{}])\"]", "true"]],
    "O(n)", "O(n)"
  ],
  [
    "min-stack", "Min Stack", "Stack", "Stack & Monotonic Stack", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Bloomberg"],
    [["ops", "string[]"], ["vals", "int[]"], "int[]"],
    "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.",
    [["[[\"push\",\"push\",\"push\",\"getMin\",\"pop\",\"top\",\"getMin\"],[-2,0,-3,0,0,0,0]]", "[-3,0,-2]"], ["[[\"push\",\"getMin\"],[5,0]]", "[5]"]],
    "O(1)", "O(n)"
  ],
  [
    "evaluate-reverse-polish-notation", "Evaluate Reverse Polish Notation", "Stack", "Stack & Monotonic Stack", "Medium",
    ["NeetCode 150", "Top Interview"], ["LinkedIn", "Amazon"],
    [["tokens", "string[]"], "int"],
    "Evaluate the value of an arithmetic expression in Reverse Polish Notation.",
    [["[[\"2\",\"1\",\"+\",\"3\",\"*\"]]", "9"], ["[[\"4\",\"13\",\"5\",\"/\",\"+\"]]", "6"]],
    "O(n)", "O(n)"
  ],
  [
    "generate-parentheses", "Generate Parentheses", "Stack", "Stack & Monotonic Stack", "Medium",
    ["NeetCode 150", "Top Interview"], ["Google", "Amazon"],
    [["n", "int"], "string[]"],
    "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    [["[3]", "[\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]"], ["[1]", "[\"()\"]"]],
    "O(4^n / sqrt(n))", "O(n)"
  ],
  [
    "daily-temperatures", "Daily Temperatures", "Stack", "Stack & Monotonic Stack", "Medium",
    ["NeetCode 150"], ["Meta", "Google"],
    [["temperatures", "int[]"], "int[]"],
    "Return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.",
    [["[[73,74,75,71,69,72,76,73]]", "[1,1,4,2,1,1,0,0]"], ["[[30,40,50,60]]", "[1,1,1,0]"]],
    "O(n)", "O(n)"
  ],
  [
    "car-fleet", "Car Fleet", "Stack", "Stack & Monotonic Stack", "Medium",
    ["NeetCode 150"], ["Google", "Target"],
    [["target", "int"], ["position", "int[]"], ["speed", "int[]"], "int"],
    "Return the number of car fleets that will arrive at the destination target.",
    [["[12,[10,8,0,5,3],[2,4,1,1,3]]", "3"], ["[10,[3],[3]]", "1"]],
    "O(n log n)", "O(n)"
  ],
  [
    "largest-rectangle-in-histogram", "Largest Rectangle in Histogram", "Stack", "Stack & Monotonic Stack", "Hard",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google"],
    [["heights", "int[]"], "int"],
    "Given an array of integers heights representing histogram bar heights of width 1, return the area of the largest rectangle.",
    [["[[2,1,5,6,2,3]]", "10"], ["[[2,4]]", "4"]],
    "O(n)", "O(n)"
  ],
  [
    "next-greater-element-i", "Next Greater Element I", "Stack", "Stack & Monotonic Stack", "Easy",
    ["DSA 300"], ["Amazon"],
    [["nums1", "int[]"], ["nums2", "int[]"], "int[]"],
    "For each element in nums1, find the first greater element to its right in nums2, or -1 if it does not exist.",
    [["[[4,1,2],[1,3,4,2]]", "[-1,3,-1]"], ["[[2,4],[1,2,3,4]]", "[3,-1]"]],
    "O(n+m)", "O(n)"
  ],
  [
    "next-greater-element-ii", "Next Greater Element II", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["nums", "int[]"], "int[]"],
    "Given a circular integer array nums, return the next greater number for every element in nums.",
    [["[[1,2,1]]", "[2,-1,2]"], ["[[1,2,3,4,3]]", "[2,3,4,-1,4]"]],
    "O(n)", "O(n)"
  ],
  [
    "asteroid-collision", "Asteroid Collision", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Amazon", "DoorDash"],
    [["asteroids", "int[]"], "int[]"],
    "Find the state of the asteroids after all collisions (+ moves right, - moves left, smaller explodes).",
    [["[[5,10,-5]]", "[5,10]"], ["[[8,-8]]", "[]"]],
    "O(n)", "O(n)"
  ],
  [
    "decode-string", "Decode String", "Stack", "Stack & Monotonic Stack", "Medium",
    ["Top Interview"], ["Google", "Bloomberg"],
    [["s", "string"], "string"],
    "Given an encoded string like k[encoded_string], return its decoded string.",
    [["[\"3[a]2[bc]\"]", "\"aaabcbc\""], ["[\"3[a2[c]]\"]", "\"accaccacc\""]],
    "O(n)", "O(n)"
  ],
  [
    "basic-calculator", "Basic Calculator", "Stack", "Stack & Monotonic Stack", "Hard",
    ["Top Interview"], ["Meta", "Google"],
    [["s", "string"], "int"],
    "Evaluate a valid arithmetic expression string containing digits, '+', '-', '(', ')', and spaces.",
    [["[\"1 + 1\"]", "2"], ["[\"(1+(4+5+2)-3)+(6+8)\"]", "23"]],
    "O(n)", "O(n)"
  ],
  [
    "basic-calculator-ii", "Basic Calculator II", "Stack", "Stack & Monotonic Stack", "Medium",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["s", "string"], "int"],
    "Evaluate a valid arithmetic expression string containing non-negative integers, '+', '-', '*', '/', and spaces.",
    [["[\"3+2*2\"]", "7"], ["[\" 3+5 / 2 \"]", "5"]],
    "O(n)", "O(n)"
  ],
  [
    "simplify-path", "Simplify Path", "Stack", "Stack & Monotonic Stack", "Medium",
    ["Top Interview"], ["Meta"],
    [["path", "string"], "string"],
    "Convert an absolute Unix-style file path into its simplified canonical path.",
    [["[\"/home/\"]", "\"/home\""], ["[\"/home//foo/\"]", "\"/home/foo\""], ["[\"/../\"]", "\"/\""]],
    "O(n)", "O(n)"
  ],
  [
    "remove-k-digits", "Remove K Digits", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Google", "Microsoft"],
    [["num", "string"], ["k", "int"], "string"],
    "Given string num representing a non-negative integer and an integer k, return the smallest possible integer after removing k digits.",
    [["[\"1432219\",3]", "\"1219\""], ["[\"10200\",1]", "\"200\""]],
    "O(n)", "O(n)"
  ],
  [
    "online-stock-span", "Online Stock Span", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Amazon"],
    [["prices", "int[]"], "int[]"],
    "For each day's price, compute the span of the stock's price (consecutive days with price <= today's price).",
    [["[[100,80,60,70,60,75,85]]", "[1,1,1,2,1,4,6]"], ["[[10,20,30]]", "[1,2,3]"]],
    "O(n)", "O(n)"
  ],
  [
    "132-pattern", "132 Pattern", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Amazon"],
    [["nums", "int[]"], "bool"],
    "Return true if there is a 132 pattern (i < j < k and nums[i] < nums[k] < nums[j]) in nums.",
    [["[[1,2,3,4]]", "false"], ["[[3,1,4,2]]", "true"]],
    "O(n)", "O(n)"
  ],
  [
    "sum-of-subarray-minimums", "Sum of Subarray Minimums", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["arr", "int[]"], "int"],
    "Find the sum of min(b) over every contiguous subarray b of arr, modulo 10^9 + 7.",
    [["[[3,1,2,4]]", "17"], ["[[11,81,94,43,3]]", "444"]],
    "O(n)", "O(n)"
  ],
  [
    "longest-valid-parentheses", "Longest Valid Parentheses", "Stack", "Stack & Monotonic Stack", "Hard",
    ["DSA 300"], ["Amazon", "Google"],
    [["s", "string"], "int"],
    "Given a string containing just '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",
    [["[\"(()\"]", "2"], ["[\")()())\"]", "4"]],
    "O(n)", "O(n)"
  ],
  [
    "maximal-rectangle", "Maximal Rectangle", "Stack", "Stack & Monotonic Stack", "Hard",
    ["DSA 300"], ["Google", "Amazon"],
    [["matrix", "string[][]"], "int"],
    "Given a rows x cols binary matrix filled with '0's and '1's, find the largest rectangle containing only '1's and return its area.",
    [["[[[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]]", "6"], ["[[[\"0\"]]]", "0"]],
    "O(r*c)", "O(c)"
  ],
  [
    "remove-all-adjacent-duplicates-in-string-ii", "Remove All Adjacent Duplicates in String II", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Bloomberg", "Meta"],
    [["s", "string"], ["k", "int"], "string"],
    "Repeatedly remove k adjacent and equal letters from s until no longer possible, then return the final string.",
    [["[\"abcd\",2]", "\"abcd\""], ["[\"deeedbbcccbdaa\",3]", "\"aa\""]],
    "O(n)", "O(n)"
  ],
  [
    "flatten-nested-list-iterator", "Flatten Nested List Iterator", "Stack", "Stack & Monotonic Stack", "Medium",
    ["DSA 300"], ["Meta", "Google"],
    [["nestedList", "int[][]"], "int[]"],
    "Flatten a nested list of integers into a single sequential array of integers.",
    [["[[[1,1],[2],[1,1]]]", "[1,1,2,1,1]"], ["[[[1],[4,6]]]", "[1,4,6]"]],
    "O(n)", "O(n)"
  ],

  // 5. Binary Search
  [
    "binary-search", "Binary Search", "Binary Search", "Binary Search", "Easy",
    ["NeetCode 150"], ["Microsoft", "Amazon"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Given a sorted array of integers nums and an integer target, search target in nums in O(log n) time. Return its index or -1.",
    [["[[-1,0,3,5,9,12],9]", "4"], ["[[-1,0,3,5,9,12],2]", "-1"]],
    "O(log n)", "O(1)"
  ],
  [
    "search-a-2d-matrix", "Search a 2D Matrix", "Binary Search", "Binary Search", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["matrix", "int[][]"], ["target", "int"], "bool"],
    "Search for a target value in an m x n sorted matrix where each row is sorted and the first integer of each row exceeds the previous row's last.",
    [["[[[1,3,5,7],[10,11,16,20],[23,30,34,60]],3]", "true"], ["[[[1,3,5,7],[10,11,16,20],[23,30,34,60]],13]", "false"]],
    "O(log(m*n))", "O(1)"
  ],
  [
    "koko-eating-bananas", "Koko Eating Bananas", "Binary Search", "Binary Search", "Medium",
    ["NeetCode 150"], ["Google", "Airbnb"],
    [["piles", "int[]"], ["h", "int"], "int"],
    "Return the minimum integer eating speed k such that Koko can eat all banana piles within h hours.",
    [["[[3,6,7,11],8]", "4"], ["[[30,11,23,4,20],5]", "30"]],
    "O(n log m)", "O(1)"
  ],
  [
    "find-minimum-in-rotated-sorted-array", "Find Minimum in Rotated Sorted Array", "Binary Search", "Binary Search", "Medium",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Microsoft"],
    [["nums", "int[]"], "int"],
    "Given the sorted rotated array nums of unique elements, return the minimum element in O(log n) time.",
    [["[[3,4,5,1,2]]", "1"], ["[[4,5,6,7,0,1,2]]", "0"]],
    "O(log n)", "O(1)"
  ],
  [
    "search-in-rotated-sorted-array", "Search in Rotated Sorted Array", "Binary Search", "Binary Search", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Amazon", "PhonePe"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Given an integer array nums rotated at an unknown pivot, return the index of target in O(log n) time, or -1 if not found.",
    [["[[4,5,6,7,0,1,2],0]", "4"], ["[[4,5,6,7,0,1,2],3]", "-1"]],
    "O(log n)", "O(1)"
  ],
  [
    "time-based-key-value-store", "Time Based Key-Value Store", "Binary Search", "Binary Search", "Medium",
    ["NeetCode 150"], ["Google", "Apple"],
    [["timestamps", "int[]"], ["target", "int"], "int"],
    "Given sorted timestamps for a key, find the largest timestamp <= target using binary search (or -1).",
    [["[[1,4,8,12],6]", "4"], ["[[2,5,9],1]", "-1"]],
    "O(log n)", "O(n)"
  ],
  [
    "median-of-two-sorted-arrays", "Median of Two Sorted Arrays", "Binary Search", "Binary Search", "Hard",
    ["NeetCode 150", "Top Interview"], ["Google", "Amazon", "Goldman Sachs"],
    [["nums1", "int[]"], ["nums2", "int[]"], "double"],
    "Given two sorted arrays nums1 and nums2 of size m and n, return the median of the two sorted arrays in O(log(m+n)) time.",
    [["[[1,3],[2]]", "2"], ["[[1,2],[3,4]]", "2.5"]],
    "O(log(min(m,n)))", "O(1)"
  ],
  [
    "search-insert-position", "Search Insert Position", "Binary Search", "Binary Search", "Easy",
    ["Top Interview"], ["Google", "Apple"],
    [["nums", "int[]"], ["target", "int"], "int"],
    "Given a sorted array of distinct integers and a target value, return the index if found, or the index where it would be inserted.",
    [["[[1,3,5,6],5]", "2"], ["[[1,3,5,6],2]", "1"]],
    "O(log n)", "O(1)"
  ],
  [
    "find-first-and-last-position-of-element-in-sorted-array", "Find First and Last Position of Element in Sorted Array", "Binary Search", "Binary Search", "Medium",
    ["Top Interview"], ["Meta", "LinkedIn"],
    [["nums", "int[]"], ["target", "int"], "int[]"],
    "Find the starting and ending position of a given target value in a sorted array in O(log n) time.",
    [["[[5,7,7,8,8,10],8]", "[3,4]"], ["[[5,7,7,8,8,10],6]", "[-1,-1]"]],
    "O(log n)", "O(1)"
  ],
  [
    "find-peak-element", "Find Peak Element", "Binary Search", "Binary Search", "Medium",
    ["Top Interview"], ["Meta", "Google"],
    [["nums", "int[]"], "int"],
    "A peak element is strictly greater than its neighbors. Find any peak element and return its index in O(log n) time.",
    [["[[1,2,3,1]]", "2"], ["[[1,2,1,3,5,6,4]]", "5"]],
    "O(log n)", "O(1)"
  ],
  [
    "sqrtx", "Sqrt(x)", "Binary Search", "Binary Search", "Easy",
    ["Top Interview"], ["Bloomberg", "Apple"],
    [["x", "int"], "int"],
    "Given a non-negative integer x, return the square root of x rounded down to the nearest integer without using built-in exponent operators.",
    [["[4]", "2"], ["[8]", "2"]],
    "O(log x)", "O(1)"
  ],
  [
    "capacity-to-ship-packages-within-d-days", "Capacity To Ship Packages Within D Days", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Meta", "Amazon"],
    [["weights", "int[]"], ["days", "int"], "int"],
    "Return the least weight capacity of the ship that will result in all packages being shipped within days days.",
    [["[[1,2,3,4,5,6,7,8,9,10],5]", "15"], ["[[3,2,2,4,1,4],3]", "6"]],
    "O(n log S)", "O(1)"
  ],
  [
    "split-array-largest-sum", "Split Array Largest Sum", "Binary Search", "Binary Search", "Hard",
    ["DSA 300"], ["Google", "Meta"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Split nums into k non-empty contiguous subarrays so that the largest sum of any subarray is minimized.",
    [["[[7,2,5,10,8],2]", "18"], ["[[1,2,3,4,5],2]", "9"]],
    "O(n log S)", "O(1)"
  ],
  [
    "single-element-in-a-sorted-array", "Single Element in a Sorted Array", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["nums", "int[]"], "int"],
    "Every element appears twice except for one element which appears once. Find that single element in O(log n) time.",
    [["[[1,1,2,3,3,4,4,8,8]]", "2"], ["[[3,3,7,7,10,11,11]]", "10"]],
    "O(log n)", "O(1)"
  ],
  [
    "search-in-rotated-sorted-array-ii", "Search in Rotated Sorted Array II", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Amazon"],
    [["nums", "int[]"], ["target", "int"], "bool"],
    "Given a rotated sorted array nums that may contain duplicates, return true if target is in nums.",
    [["[[2,5,6,0,0,1,2],0]", "true"], ["[[2,5,6,0,0,1,2],3]", "false"]],
    "O(log n)", "O(1)"
  ],
  [
    "find-k-closest-elements", "Find K Closest Elements", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Meta", "Uber"],
    [["arr", "int[]"], ["k", "int"], ["x", "int"], "int[]"],
    "Given a sorted integer array arr, return the k closest integers to x in ascending order.",
    [["[[1,2,3,4,5],4,3]", "[1,2,3,4]"], ["[[1,2,3,4,5],4,-1]", "[1,2,3,4]"]],
    "O(log(n-k)+k)", "O(1)"
  ],
  [
    "minimum-number-of-days-to-make-m-bouquets", "Minimum Number of Days to Make m Bouquets", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Google"],
    [["bloomDay", "int[]"], ["m", "int"], ["k", "int"], "int"],
    "Return the minimum number of days needed to make m bouquets using k adjacent bloomed flowers each, or -1 if impossible.",
    [["[[1,10,3,10,2],3,1]", "3"], ["[[1,10,3,10,2],3,2]", "-1"]],
    "O(n log max)", "O(1)"
  ],
  [
    "magnetic-force-between-two-balls", "Magnetic Force Between Two Balls", "Binary Search", "Binary Search", "Medium",
    ["DSA 300"], ["Google", "Amazon"],
    [["position", "int[]"], ["m", "int"], "int"],
    "Place m balls in basket positions such that the minimum magnetic force (distance) between any two balls is maximized.",
    [["[[1,2,3,4,7],3]", "3"], ["[[5,4,3,2,1,1000000000],2]", "999999999"]],
    "O(n log R)", "O(1)"
  ],
  [
    "kth-missing-positive-number", "Kth Missing Positive Number", "Binary Search", "Binary Search", "Easy",
    ["DSA 300"], ["Meta", "Amazon"],
    [["arr", "int[]"], ["k", "int"], "int"],
    "Given an array arr of positive integers sorted in strictly increasing order and an integer k, return the kth positive integer missing from arr.",
    [["[[2,3,4,7,11],5]", "9"], ["[[1,2,3,4],2]", "6"]],
    "O(log n)", "O(1)"
  ],
  [
    "find-in-mountain-array", "Find in Mountain Array", "Binary Search", "Binary Search", "Hard",
    ["DSA 300"], ["Google"],
    [["mountainArr", "int[]"], ["target", "int"], "int"],
    "Return the minimum index such that mountainArr[index] == target, or -1 if no such index exists.",
    [["[[1,2,3,4,5,3,1],3]", "2"], ["[[0,1,2,4,2,1],3]", "-1"]],
    "O(log n)", "O(1)"
  ],
  [
    "kth-smallest-number-in-multiplication-table", "Kth Smallest Number in Multiplication Table", "Binary Search", "Binary Search", "Hard",
    ["DSA 300"], ["Google"],
    [["m", "int"], ["n", "int"], ["k", "int"], "int"],
    "Given integers m, n, and k, return the kth smallest element in the m x n multiplication table.",
    [["[3,3,5]", "3"], ["[2,3,6]", "6"]],
    "O(m log(m*n))", "O(1)"
  ],
  [
    "find-k-th-smallest-pair-distance", "Find K-th Smallest Pair Distance", "Binary Search", "Binary Search", "Hard",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Return the kth smallest distance among all pairs nums[i] and nums[j] where 0 <= i < j < nums.length.",
    [["[[1,3,1],1]", "0"], ["[[1,6,1],3]", "5"]],
    "O(n log W)", "O(1)"
  ],

  // 6. Linked List
  [
    "reverse-linked-list", "Reverse Linked List", "LinkedList", "Linked List", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["head", "ListNode"], "ListNode"],
    "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    [["[[1,2,3,4,5]]", "[5,4,3,2,1]"], ["[[1,2]]", "[2,1]"]],
    "O(n)", "O(1)"
  ],
  [
    "merge-two-sorted-lists", "Merge Two Sorted Lists", "LinkedList", "Linked List", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["list1", "ListNode"], ["list2", "ListNode"], "ListNode"],
    "Merge two sorted linked lists into one sorted linked list and return the head.",
    [["[[1,2,4],[1,3,4]]", "[1,1,2,3,4,4]"], ["[[],[]]", "[]"]],
    "O(n+m)", "O(1)"
  ],
  [
    "reorder-list", "Reorder List", "LinkedList", "Linked List", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Amazon"],
    [["head", "ListNode"], "ListNode"],
    "Reorder the singly linked list L0 -> L1 -> ... -> Ln into L0 -> Ln -> L1 -> Ln-1 -> ...",
    [["[[1,2,3,4]]", "[1,4,2,3]"], ["[[1,2,3,4,5]]", "[1,5,2,4,3]"]],
    "O(n)", "O(1)"
  ],
  [
    "remove-nth-node-from-end-of-list", "Remove Nth Node From End of List", "LinkedList", "Linked List", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Meta"],
    [["head", "ListNode"], ["n", "int"], "ListNode"],
    "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    [["[[1,2,3,4,5],2]", "[1,2,3,5]"], ["[[1],1]", "[]"]],
    "O(n)", "O(1)"
  ],
  [
    "copy-list-with-random-pointer", "Copy List with Random Pointer", "LinkedList", "Linked List", "Medium",
    ["NeetCode 150", "Top Interview"], ["Meta", "Amazon"],
    [["head", "ListNode"], "ListNode"],
    "Construct a deep copy of a linked list where each node also contains a random pointer.",
    [["[[7,13,11,10,1]]", "[7,13,11,10,1]"], ["[[1,2]]", "[1,2]"]],
    "O(n)", "O(1)"
  ],
  [
    "add-two-numbers", "Add Two Numbers", "LinkedList", "Linked List", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google", "Microsoft"],
    [["l1", "ListNode"], ["l2", "ListNode"], "ListNode"],
    "Add two non-negative integers represented by linked lists in reverse order and return the sum as a linked list.",
    [["[[2,4,3],[5,6,4]]", "[7,0,8]"], ["[[0],[0]]", "[0]"]],
    "O(max(m,n))", "O(max(m,n))"
  ],
  [
    "linked-list-cycle", "Linked List Cycle", "LinkedList", "Linked List", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Microsoft"],
    [["head", "ListNode"], "bool"],
    "Given head of a linked list, determine if the linked list has a cycle in it using O(1) memory.",
    [["[[3,2,0,-4]]", "false"], ["[[1]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "linked-list-cycle-ii", "Linked List Cycle II", "LinkedList", "Linked List", "Medium",
    ["DSA 300"], ["Amazon", "Microsoft"],
    [["head", "ListNode"], "int"],
    "Given the head of a linked list, return the node value where the cycle begins, or -1 if there is no cycle.",
    [["[[3,2,0,-4]]", "-1"], ["[[1]]", "-1"]],
    "O(n)", "O(1)"
  ],
  [
    "lru-cache", "LRU Cache", "LinkedList", "Linked List", "Medium",
    ["NeetCode 150", "Top Interview"], ["Amazon", "Google", "Microsoft", "Uber"],
    [["capacity", "int"], ["ops", "string[]"], ["vals", "int[][]"], "int[]"],
    "Design a data structure following the Least Recently Used (LRU) cache constraints with O(1) get and put.",
    [["[2,[\"put\",\"put\",\"get\",\"put\",\"get\"],[[1,1],[2,2],[1],[3,3],[2]]]", "[1,-1]"], ["[1,[\"put\",\"put\",\"get\"],[[1,10],[2,20],[1]]]", "[-1]"]],
    "O(1)", "O(capacity)"
  ],
  [
    "lfu-cache", "LFU Cache", "LinkedList", "Linked List", "Hard",
    ["DSA 300"], ["Amazon", "Google"],
    [["capacity", "int"], ["ops", "string[]"], ["vals", "int[][]"], "int[]"],
    "Design and implement a data structure for a Least Frequently Used (LFU) cache with O(1) time complexity.",
    [["[2,[\"put\",\"put\",\"get\",\"put\",\"get\",\"get\"],[[1,1],[2,2],[1],[3,3],[2],[3]]]", "[1,-1,3]"], ["[0,[\"put\",\"get\"],[[0,0],[0]]]", "[-1]"]],
    "O(1)", "O(capacity)"
  ],
  [
    "merge-k-sorted-lists", "Merge k Sorted Lists", "LinkedList", "Linked List", "Hard",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Amazon", "Google"],
    [["lists", "int[][]"], "int[]"],
    "You are given an array of k sorted linked-lists. Merge all the linked-lists into one sorted list and return it.",
    [["[[[1,4,5],[1,3,4],[2,6]]]", "[1,1,2,3,4,4,5,6]"], ["[[]]", "[]"]],
    "O(N log k)", "O(k)"
  ],
  [
    "reverse-nodes-in-k-group", "Reverse Nodes in k-Group", "LinkedList", "Linked List", "Hard",
    ["NeetCode 150", "Top Interview"], ["Microsoft", "Amazon"],
    [["head", "ListNode"], ["k", "int"], "ListNode"],
    "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list.",
    [["[[1,2,3,4,5],2]", "[2,1,4,3,5]"], ["[[1,2,3,4,5],3]", "[3,2,1,4,5]"]],
    "O(n)", "O(1)"
  ],
  [
    "middle-of-the-linked-list", "Middle of the Linked List", "LinkedList", "Linked List", "Easy",
    ["DSA 300"], ["Amazon", "Apple"],
    [["head", "ListNode"], "ListNode"],
    "Given the head of a singly linked list, return the middle node (second middle if two) of the linked list.",
    [["[[1,2,3,4,5]]", "[3,4,5]"], ["[[1,2,3,4,5,6]]", "[4,5,6]"]],
    "O(n)", "O(1)"
  ],
  [
    "palindrome-linked-list", "Palindrome Linked List", "LinkedList", "Linked List", "Easy",
    ["Top Interview"], ["Meta", "Amazon"],
    [["head", "ListNode"], "bool"],
    "Given the head of a singly linked list, return true if it is a palindrome or false otherwise.",
    [["[[1,2,2,1]]", "true"], ["[[1,2]]", "false"]],
    "O(n)", "O(1)"
  ],
  [
    "intersection-of-two-linked-lists", "Intersection of Two Linked Lists", "LinkedList", "Linked List", "Easy",
    ["Top Interview"], ["Amazon", "Microsoft"],
    [["listA", "int[]"], ["listB", "int[]"], "int"],
    "Return the value of the node where two singly linked lists intersect, or -1 if they do not intersect.",
    [["[[4,1,8,4,5],[5,6,1,8,4,5]]", "8"], ["[[2,6,4],[1,5]]", "-1"]],
    "O(m+n)", "O(1)"
  ],
  [
    "sort-list", "Sort List", "LinkedList", "Linked List", "Medium",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["head", "ListNode"], "ListNode"],
    "Given the head of a linked list, return the list after sorting it in ascending order in O(n log n) time.",
    [["[[4,2,1,3]]", "[1,2,3,4]"], ["[[-1,5,3,4,0]]", "[-1,0,3,4,5]"]],
    "O(n log n)", "O(log n)"
  ],
  [
    "rotate-list", "Rotate List", "LinkedList", "Linked List", "Medium",
    ["Top Interview"], ["Amazon"],
    [["head", "ListNode"], ["k", "int"], "ListNode"],
    "Given the head of a linked list, rotate the list to the right by k places.",
    [["[[1,2,3,4,5],2]", "[4,5,1,2,3]"], ["[[0,1,2],4]", "[2,0,1]"]],
    "O(n)", "O(1)"
  ],
  [
    "reverse-linked-list-ii", "Reverse Linked List II", "LinkedList", "Linked List", "Medium",
    ["Top Interview"], ["Meta", "Amazon"],
    [["head", "ListNode"], ["left", "int"], ["right", "int"], "ListNode"],
    "Reverse the nodes of a singly linked list from position left to position right (1-indexed) in one pass.",
    [["[[1,2,3,4,5],2,4]", "[1,4,3,2,5]"], ["[[5],1,1]", "[5]"]],
    "O(n)", "O(1)"
  ],
  [
    "odd-even-linked-list", "Odd Even Linked List", "LinkedList", "Linked List", "Medium",
    ["DSA 300"], ["Amazon", "Microsoft"],
    [["head", "ListNode"], "ListNode"],
    "Group all nodes with odd indices together followed by the nodes with even indices in O(1) space.",
    [["[[1,2,3,4,5]]", "[1,3,5,2,4]"], ["[[2,1,3,5,6,4,7]]", "[2,3,6,7,1,5,4]"]],
    "O(n)", "O(1)"
  ],
  [
    "swap-nodes-in-pairs", "Swap Nodes in Pairs", "LinkedList", "Linked List", "Medium",
    ["DSA 300"], ["Microsoft", "Uber"],
    [["head", "ListNode"], "ListNode"],
    "Given a linked list, swap every two adjacent nodes and return its head without modifying node values.",
    [["[[1,2,3,4]]", "[2,1,4,3]"], ["[[1]]", "[1]"]],
    "O(n)", "O(1)"
  ],
  [
    "design-browser-history", "Design Browser History", "LinkedList", "Linked List", "Medium",
    ["DSA 300"], ["Bloomberg", "Roblox"],
    [["homepage", "string"], ["steps", "string[]"], "string[]"],
    "Simulate a browser history supporting visit(url), back(steps), and forward(steps).",
    [["[\"leetcode.com\",[\"google.com\",\"facebook.com\",\"back:1\"]]","[\"google.com\"]"], ["[\"home.com\",[\"a.com\",\"back:1\"]]", "[\"home.com\"]"]],
    "O(1)", "O(n)"
  ],

  // 7. Trees & BST
  [
    "invert-binary-tree", "Invert Binary Tree", "Tree", "Trees & BST", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Google", "Amazon"],
    [["root", "TreeNode"], "int[]"],
    "Given the root of a binary tree, invert the tree (mirror it), and return its level-order values.",
    [["[[4,2,7,1,3,6,9]]", "[4,7,2,9,6,3,1]"], ["[[2,1,3]]", "[2,3,1]"]],
    "O(n)", "O(h)"
  ],
  [
    "maximum-depth-of-binary-tree", "Maximum Depth of Binary Tree", "Tree", "Trees & BST", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "LinkedIn"],
    [["root", "TreeNode"], "int"],
    "Given the root of a binary tree, return its maximum depth (number of nodes along the longest root-to-leaf path).",
    [["[[3,9,20,null,null,15,7]]", "3"], ["[[1,null,2]]", "2"]],
    "O(n)", "O(h)"
  ],
  [
    "diameter-of-binary-tree", "Diameter of Binary Tree", "Tree", "Trees & BST", "Easy",
    ["NeetCode 150"], ["Meta", "Google"],
    [["root", "TreeNode"], "int"],
    "Return the length (in edges) of the longest path between any two nodes in a binary tree.",
    [["[[1,2,3,4,5]]", "3"], ["[[1,2]]", "1"]],
    "O(n)", "O(h)"
  ],
  [
    "balanced-binary-tree", "Balanced Binary Tree", "Tree", "Trees & BST", "Easy",
    ["NeetCode 150"], ["Amazon", "Spotify"],
    [["root", "TreeNode"], "bool"],
    "Determine if a binary tree is height-balanced (subtrees of every node differ in height by at most 1).",
    [["[[3,9,20,null,null,15,7]]", "true"], ["[[1,2,2,3,3,null,null,4,4]]", "false"]],
    "O(n)", "O(h)"
  ],
  [
    "same-tree", "Same Tree", "Tree", "Trees & BST", "Easy",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon"],
    [["p", "TreeNode"], ["q", "TreeNode"], "bool"],
    "Given the roots of two binary trees p and q, check if they are structurally identical and have the same node values.",
    [["[[1,2,3],[1,2,3]]", "true"], ["[[1,2],[1,null,2]]", "false"]],
    "O(n)", "O(h)"
  ],
  [
    "subtree-of-another-tree", "Subtree of Another Tree", "Tree", "Trees & BST", "Easy",
    ["Blind 75", "NeetCode 150"], ["Amazon", "Meta"],
    [["root", "TreeNode"], ["subRoot", "TreeNode"], "bool"],
    "Return true if there is a subtree of root with the same structure and node values of subRoot.",
    [["[[3,4,5,1,2],[4,1,2]]", "true"], ["[[3,4,5,1,2,null,null,null,null,0],[4,1,2]]", "false"]],
    "O(m*n)", "O(h)"
  ],
  [
    "lowest-common-ancestor-of-a-binary-search-tree", "Lowest Common Ancestor of a BST", "Tree", "Trees & BST", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Amazon"],
    [["root", "TreeNode"], ["p", "int"], ["q", "int"], "int"],
    "Given a binary search tree (BST), find the lowest common ancestor (LCA) value of two given values p and q.",
    [["[[6,2,8,0,4,7,9,null,null,3,5],2,8]", "6"], ["[[6,2,8,0,4,7,9,null,null,3,5],2,4]", "2"]],
    "O(h)", "O(1)"
  ],
  [
    "lowest-common-ancestor-of-a-binary-tree", "Lowest Common Ancestor of a Binary Tree", "Tree", "Trees & BST", "Medium",
    ["Top Interview"], ["Meta", "Amazon", "Google"],
    [["root", "TreeNode"], ["p", "int"], ["q", "int"], "int"],
    "Given a binary tree, find the lowest common ancestor (LCA) value of two given nodes p and q.",
    [["[[3,5,1,6,2,0,8,null,null,7,4],5,1]", "3"], ["[[3,5,1,6,2,0,8,null,null,7,4],5,4]", "5"]],
    "O(n)", "O(h)"
  ],
  [
    "binary-tree-level-order-traversal", "Binary Tree Level Order Traversal", "Tree", "Trees & BST", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Amazon"],
    [["root", "TreeNode"], "int[][]"],
    "Given the root of a binary tree, return the level order traversal of its nodes' values (from left to right, level by level).",
    [["[[3,9,20,null,null,15,7]]", "[[3],[9,20],[15,7]]"], ["[[1]]", "[[1]]"]],
    "O(n)", "O(n)"
  ],
  [
    "binary-tree-right-side-view", "Binary Tree Right Side View", "Tree", "Trees & BST", "Medium",
    ["NeetCode 150", "Top Interview"], ["Meta", "Amazon"],
    [["root", "TreeNode"], "int[]"],
    "Imagine standing on the right side of a binary tree; return the values of the nodes you can see ordered from top to bottom.",
    [["[[1,2,3,null,5,null,4]]", "[1,3,4]"], ["[[1,null,3]]", "[1,3]"]],
    "O(n)", "O(n)"
  ],
  [
    "count-good-nodes-in-binary-tree", "Count Good Nodes in Binary Tree", "Tree", "Trees & BST", "Medium",
    ["NeetCode 150"], ["Microsoft"],
    [["root", "TreeNode"], "int"],
    "A node X is good if in the path from root to X there are no nodes with a value greater than X. Return the count of good nodes.",
    [["[[3,1,4,3,null,1,5]]", "4"], ["[[3,3,null,4,2]]", "3"]],
    "O(n)", "O(h)"
  ],
  [
    "validate-binary-search-tree", "Validate Binary Search Tree", "Tree", "Trees & BST", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Meta"],
    [["root", "TreeNode"], "bool"],
    "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
    [["[[2,1,3]]", "true"], ["[[5,1,4,null,null,3,6]]", "false"]],
    "O(n)", "O(h)"
  ],
  [
    "kth-smallest-element-in-a-bst", "Kth Smallest Element in a BST", "Tree", "Trees & BST", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Uber", "Amazon"],
    [["root", "TreeNode"], ["k", "int"], "int"],
    "Given the root of a binary search tree and an integer k, return the kth smallest value (1-indexed) in the tree.",
    [["[[3,1,4,null,2],1]", "1"], ["[[5,3,6,2,4,null,null,1],3]", "3"]],
    "O(h+k)", "O(h)"
  ],
  [
    "construct-binary-tree-from-preorder-and-inorder-traversal", "Construct Binary Tree from Preorder and Inorder Traversal", "Tree", "Trees & BST", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Microsoft", "Amazon"],
    [["preorder", "int[]"], ["inorder", "int[]"], "int[]"],
    "Given preorder and inorder traversal arrays of a binary tree, construct the binary tree and return its level-order values.",
    [["[[3,9,20,15,7],[9,3,15,20,7]]", "[3,9,20,15,7]"], ["[[-1],[-1]]", "[-1]"]],
    "O(n)", "O(n)"
  ],
  [
    "binary-tree-maximum-path-sum", "Binary Tree Maximum Path Sum", "Tree", "Trees & BST", "Hard",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Meta", "Google", "Amazon"],
    [["root", "TreeNode"], "int"],
    "Return the maximum path sum of any non-empty path in a binary tree (a path may start and end at any node).",
    [["[[1,2,3]]", "6"], ["[[-10,9,20,null,null,15,7]]", "42"]],
    "O(n)", "O(h)"
  ],
  [
    "serialize-and-deserialize-binary-tree", "Serialize and Deserialize Binary Tree", "Tree", "Trees & BST", "Hard",
    ["Blind 75", "NeetCode 150"], ["Meta", "LinkedIn", "Google"],
    [["root", "TreeNode"], "string"],
    "Design an algorithm to serialize a binary tree into a string and deserialize it back to the identical tree structure.",
    [["[[1,2,3,null,null,4,5]]", "\"1,2,3,null,null,4,5\""], ["[[]]", "\"\""]],
    "O(n)", "O(n)"
  ],
  [
    "binary-tree-inorder-traversal", "Binary Tree Inorder Traversal", "Tree", "Trees & BST", "Easy",
    ["Top Interview"], ["Microsoft", "Adobe"],
    [["root", "TreeNode"], "int[]"],
    "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
    [["[[1,null,2,3]]", "[1,3,2]"], ["[[1,2,3]]", "[2,1,3]"]],
    "O(n)", "O(n)"
  ],
  [
    "binary-tree-preorder-traversal", "Binary Tree Preorder Traversal", "Tree", "Trees & BST", "Easy",
    ["DSA 300"], ["Google"],
    [["root", "TreeNode"], "int[]"],
    "Given the root of a binary tree, return the preorder traversal of its nodes' values.",
    [["[[1,null,2,3]]", "[1,2,3]"], ["[[1,2,3]]", "[1,2,3]"]],
    "O(n)", "O(n)"
  ],
  [
    "binary-tree-postorder-traversal", "Binary Tree Postorder Traversal", "Tree", "Trees & BST", "Easy",
    ["DSA 300"], ["Meta"],
    [["root", "TreeNode"], "int[]"],
    "Given the root of a binary tree, return the postorder traversal of its nodes' values.",
    [["[[1,null,2,3]]", "[3,2,1]"], ["[[1,2,3]]", "[2,3,1]"]],
    "O(n)", "O(n)"
  ],
  [
    "symmetric-tree", "Symmetric Tree", "Tree", "Trees & BST", "Easy",
    ["Top Interview"], ["Amazon", "Microsoft"],
    [["root", "TreeNode"], "bool"],
    "Given the root of a binary tree, check whether it is a mirror of itself (symmetric around its center).",
    [["[[1,2,2,3,4,4,3]]", "true"], ["[[1,2,2,null,3,null,3]]", "false"]],
    "O(n)", "O(h)"
  ],
  [
    "path-sum", "Path Sum", "Tree", "Trees & BST", "Easy",
    ["Top Interview"], ["Amazon"],
    [["root", "TreeNode"], ["targetSum", "int"], "bool"],
    "Return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.",
    [["[[5,4,8,11,null,13,4,7,2,null,null,null,1],22]", "true"], ["[[1,2,3],5]", "false"]],
    "O(n)", "O(h)"
  ],
  [
    "path-sum-ii", "Path Sum II", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Bloomberg", "Amazon"],
    [["root", "TreeNode"], ["targetSum", "int"], "int[][]"],
    "Return all root-to-leaf paths where the sum of the node values in the path equals targetSum.",
    [["[[5,4,8,11,null,13,4,7,2,null,null,5,1],22]", "[[5,4,11,2],[5,8,4,5]]"], ["[[1,2,3],5]", "[]"]],
    "O(n^2)", "O(n)"
  ],
  [
    "path-sum-iii", "Path Sum III", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Amazon", "Microsoft"],
    [["root", "TreeNode"], ["targetSum", "int"], "int"],
    "Return the number of downward paths in a binary tree where the sum of values along the path equals targetSum.",
    [["[[10,5,-3,3,2,null,11,3,-2,null,1],8]", "3"], ["[[5,4,8,11,null,13,4,7,2,null,null,5,1],22]", "3"]],
    "O(n)", "O(n)"
  ],
  [
    "flatten-binary-tree-to-linked-list", "Flatten Binary Tree to Linked List", "Tree", "Trees & BST", "Medium",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["root", "TreeNode"], "int[]"],
    "Flatten a binary tree into a right-skewed linked list in-place following preorder traversal.",
    [["[[1,2,5,3,4,null,6]]", "[1,2,3,4,5,6]"], ["[[0]]", "[0]"]],
    "O(n)", "O(1)"
  ],
  [
    "binary-tree-zigzag-level-order-traversal", "Binary Tree Zigzag Level Order Traversal", "Tree", "Trees & BST", "Medium",
    ["Top Interview"], ["Amazon", "Microsoft"],
    [["root", "TreeNode"], "int[][]"],
    "Return the zigzag level order traversal (left-to-right, then right-to-left alternating) of a binary tree's values.",
    [["[[3,9,20,null,null,15,7]]", "[[3],[20,9],[15,7]]"], ["[[1]]", "[[1]]"]],
    "O(n)", "O(n)"
  ],
  [
    "populating-next-right-pointers-in-each-node", "Populating Next Right Pointers in Each Node", "Tree", "Trees & BST", "Medium",
    ["Top Interview"], ["Meta", "Microsoft"],
    [["root", "TreeNode"], "int[]"],
    "Connect each node's next pointer to its next right node on the same level in a perfect binary tree.",
    [["[[1,2,3,4,5,6,7]]", "[1,2,3,4,5,6,7]"], ["[[1]]", "[1]"]],
    "O(n)", "O(1)"
  ],
  [
    "vertical-order-traversal-of-a-binary-tree", "Vertical Order Traversal of a Binary Tree", "Tree", "Trees & BST", "Hard",
    ["DSA 300"], ["Meta", "Amazon"],
    [["root", "TreeNode"], "int[][]"],
    "Return the vertical order traversal of a binary tree sorted by column, row, and value.",
    [["[[3,9,20,null,null,15,7]]", "[[9],[3,15],[20],[7]]"], ["[[1,2,3,4,5,6,7]]", "[[4],[2],[1,5,6],[3],[7]]"]],
    "O(n log n)", "O(n)"
  ],
  [
    "all-nodes-distance-k-in-binary-tree", "All Nodes Distance K in Binary Tree", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Meta", "Amazon"],
    [["root", "TreeNode"], ["target", "int"], ["k", "int"], "int[]"],
    "Return an array of the values of all nodes that have a distance k from the target node.",
    [["[[3,5,1,6,2,0,8,null,null,7,4],5,2]", "[7,4,1]"], ["[[1],1,3]", "[]"]],
    "O(n)", "O(n)"
  ],
  [
    "delete-node-in-a-bst", "Delete Node in a BST", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Google", "Microsoft"],
    [["root", "TreeNode"], ["key", "int"], "int[]"],
    "Delete the node with the given key in a BST and return the updated tree values.",
    [["[[5,3,6,2,4,null,7],3]", "[5,4,6,2,7]"], ["[[5,3,6,2,4,null,7],0]", "[5,3,6,2,4,7]"]],
    "O(h)", "O(h)"
  ],
  [
    "insert-into-a-binary-search-tree", "Insert into a Binary Search Tree", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Amazon"],
    [["root", "TreeNode"], ["val", "int"], "int[]"],
    "Insert val into the BST and return the level-order traversal of the resulting BST.",
    [["[[4,2,7,1,3],5]", "[4,2,7,1,3,5]"], ["[[5],2]", "[5,2]"]],
    "O(h)", "O(1)"
  ],
  [
    "house-robber-iii", "House Robber III", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Uber", "Amazon"],
    [["root", "TreeNode"], "int"],
    "Houses form a binary tree. You cannot rob two directly-linked houses on the same night. Return the maximum amount you can rob.",
    [["[[3,2,3,null,3,null,1]]", "7"], ["[[3,4,5,1,3,null,1]]", "9"]],
    "O(n)", "O(h)"
  ],
  [
    "recover-binary-search-tree", "Recover Binary Search Tree", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["root", "TreeNode"], "int[]"],
    "Two nodes of a binary search tree (BST) were swapped by mistake. Recover the tree without changing its structure.",
    [["[[1,3,null,null,2]]", "[3,1,2]"], ["[[3,1,4,null,null,2]]", "[2,1,4,3]"]],
    "O(n)", "O(1)"
  ],
  [
    "convert-sorted-array-to-binary-search-tree", "Convert Sorted Array to Binary Search Tree", "Tree", "Trees & BST", "Easy",
    ["Top Interview"], ["Amazon", "Google"],
    [["nums", "int[]"], "int[]"],
    "Given an integer array nums sorted in ascending order, convert it to a height-balanced binary search tree.",
    [["[[-10,-3,0,5,9]]", "[0,-3,9,-10,5]"], ["[[1,3]]", "[3,1]"]],
    "O(n)", "O(log n)"
  ],
  [
    "construct-quad-tree", "Construct Quad Tree", "Tree", "Trees & BST", "Medium",
    ["Top Interview"], ["Google"],
    [["grid", "int[][]"], "int"],
    "Construct a Quad-Tree representing an n x n binary grid and return the number of nodes in the tree.",
    [["[[[0,1],[1,0]]]", "5"], ["[[[1,1],[1,1]]]", "1"]],
    "O(n^2)", "O(log n)"
  ],
  [
    "maximum-width-of-binary-tree", "Maximum Width of Binary Tree", "Tree", "Trees & BST", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["root", "TreeNode"], "int"],
    "Return the maximum width of a binary tree across all levels (including null nodes between endpoints).",
    [["[[1,3,2,5,3,null,9]]", "4"], ["[[1,3,2,5]]", "2"]],
    "O(n)", "O(n)"
  ],

  // 8. Tries
  [
    "implement-trie-prefix-tree", "Implement Trie (Prefix Tree)", "Trie", "Tries", "Medium",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Google", "Amazon"],
    [["ops", "string[]"], ["words", "string[]"], "bool[]"],
    "Implement a Trie with insert(word), search(word), and startsWith(prefix).",
    [["[[\"insert\",\"search\",\"search\",\"startsWith\"],[\"apple\",\"apple\",\"app\",\"app\"]]", "[true,false,true]"], ["[[\"insert\",\"search\"],[\"code\",\"code\"]]", "[true]"]],
    "O(L)", "O(N*L)"
  ],
  [
    "design-add-and-search-words-data-structure", "Design Add and Search Words Data Structure", "Trie", "Tries", "Medium",
    ["Blind 75", "NeetCode 150"], ["Meta", "Google"],
    [["ops", "string[]"], ["words", "string[]"], "bool[]"],
    "Design a data structure supporting addWord(word) and search(word) where '.' can match any letter.",
    [["[[\"add\",\"add\",\"search\",\"search\"],[\"bad\",\"dad\",\"pad\",\"b..\"]]", "[false,true]"], ["[[\"add\",\"search\"],[\"a\",\".\"]]", "[true]"]],
    "O(L)", "O(N*L)"
  ],
  [
    "word-search-ii", "Word Search II", "Trie", "Tries", "Hard",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Uber", "Microsoft"],
    [["board", "string[][]"], ["words", "string[]"], "string[]"],
    "Given an m x n board of characters and a list of strings words, return all words present on the board.",
    [["[[[\"o\",\"a\",\"a\",\"n\"],[\"e\",\"t\",\"a\",\"e\"],[\"i\",\"h\",\"k\",\"r\"],[\"i\",\"f\",\"l\",\"v\"]],[\"oath\",\"pea\",\"eat\",\"rain\"]]", "[\"eat\",\"oath\"]"], ["[[[\"a\",\"b\"],[\"c\",\"d\"]],[\"abcb\"]]", "[]"]],
    "O(M*N*4^L)", "O(W*L)"
  ],
  [
    "search-suggestions-system", "Search Suggestions System", "Trie", "Tries", "Medium",
    ["DSA 300"], ["Amazon"],
    [["products", "string[]"], ["searchWord", "string"], "string[][]"],
    "After each character of searchWord is typed, suggest at most three lexicographically smallest product names matching the prefix.",
    [["[[\"mobile\",\"mouse\",\"moneypot\",\"monitor\",\"mousepad\"],\"mouse\"]", "[[\"mobile\",\"moneypot\",\"monitor\"],[\"mobile\",\"moneypot\",\"monitor\"],[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"],[\"mouse\",\"mousepad\"]]"], ["[[\"havana\"],\"havana\"]", "[[\"havana\"],[\"havana\"],[\"havana\"],[\"havana\"],[\"havana\"],[\"havana\"]]"]],
    "O(n log n)", "O(n)"
  ],
  [
    "replace-words", "Replace Words", "Trie", "Tries", "Medium",
    ["DSA 300"], ["Uber"],
    [["dictionary", "string[]"], ["sentence", "string"], "string"],
    "Replace all words in sentence that have a root in dictionary with the shortest root.",
    [["[[\"cat\",\"bat\",\"rat\"],\"the cattle was rattled by the battery\"]", "\"the cat was rat by the bat\""], ["[[\"a\",\"b\",\"c\"],\"aadsfasf absbs bbab cadsfafs\"]", "\"a a b c\""]],
    "O(N)", "O(D)"
  ],
  [
    "maximum-xor-of-two-numbers-in-an-array", "Maximum XOR of Two Numbers in an Array", "Trie", "Tries", "Medium",
    ["DSA 300"], ["Google"],
    [["nums", "int[]"], "int"],
    "Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where 0 <= i <= j < n.",
    [["[[3,10,5,25,2,8]]", "28"], ["[[14,70,53,83,49,91,36,80,92,51,66,70]]", "127"]],
    "O(n)", "O(n)"
  ],

  // 9. Heap & Priority Queue
  [
    "kth-largest-element-in-a-stream", "Kth Largest Element in a Stream", "Heap", "Heap & Priority Queue", "Easy",
    ["NeetCode 150"], ["Amazon"],
    [["k", "int"], ["nums", "int[]"], ["adds", "int[]"], "int[]"],
    "Design a class to find the kth largest element in a stream as new values are added.",
    [["[3,[4,5,8,2],[3,5,10,9,4]]", "[4,5,5,8,8]"], ["[1,[],[1,2]]", "[1,2]"]],
    "O(n log k)", "O(k)"
  ],
  [
    "last-stone-weight", "Last Stone Weight", "Heap", "Heap & Priority Queue", "Easy",
    ["NeetCode 150"], ["Amazon"],
    [["stones", "int[]"], "int"],
    "Each turn smash the two heaviest stones together (difference remains if unequal). Return the weight of the last remaining stone or 0.",
    [["[[2,7,4,1,8,1]]", "1"], ["[[1]]", "1"]],
    "O(n log n)", "O(n)"
  ],
  [
    "k-closest-points-to-origin", "K Closest Points to Origin", "Heap", "Heap & Priority Queue", "Medium",
    ["NeetCode 150"], ["Meta", "Amazon"],
    [["points", "int[][]"], ["k", "int"], "int[][]"],
    "Given an array of points on the X-Y plane and an integer k, return the k closest points to the origin (0, 0).",
    [["[[[1,3],[-2,2]],1]", "[[-2,2]]"], ["[[[3,3],[5,-1],[-2,4]],2]", "[[3,3],[-2,4]]"]],
    "O(n log k)", "O(k)"
  ],
  [
    "kth-largest-element-in-an-array", "Kth Largest Element in an Array", "Heap", "Heap & Priority Queue", "Medium",
    ["NeetCode 150", "Top Interview"], ["Meta", "Amazon", "Google"],
    [["nums", "int[]"], ["k", "int"], "int"],
    "Given an integer array nums and an integer k, return the kth largest element in the array.",
    [["[[3,2,1,5,6,4],2]", "5"], ["[[3,2,3,1,2,4,5,5,6],4]", "4"]],
    "O(n)", "O(k)"
  ],
  [
    "task-scheduler", "Task Scheduler", "Heap", "Heap & Priority Queue", "Medium",
    ["NeetCode 150"], ["Meta", "Google"],
    [["tasks", "string[]"], ["n", "int"], "int"],
    "Return the minimum number of intervals needed to finish all tasks given cooldown n between identical tasks.",
    [["[[\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"],2]", "8"], ["[[\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"],0]", "6"]],
    "O(N)", "O(1)"
  ],
  [
    "design-twitter", "Design Twitter", "Heap", "Heap & Priority Queue", "Medium",
    ["NeetCode 150"], ["Twitter", "Amazon"],
    [["tweets", "int[][]"], "int[]"],
    "Given tweet IDs [userId, tweetId], return the 10 most recent tweet IDs in chronological order.",
    [["[[[1,5],[1,3]]]", "[3,5]"], ["[[[1,10]]]", "[10]"]],
    "O(k log n)", "O(n)"
  ],
  [
    "find-median-from-data-stream", "Find Median from Data Stream", "Heap", "Heap & Priority Queue", "Hard",
    ["Blind 75", "NeetCode 150", "Top Interview"], ["Amazon", "Google", "Apple"],
    [["nums", "int[]"], "double[]"],
    "Maintain a data stream supporting addNum(num) and findMedian() after each insertion.",
    [["[[1,2,3]]", "[1,1.5,2]"], ["[[5,15,1]]", "[5,10,5]"]],
    "O(log n)", "O(n)"
  ],
  [
    "ipo", "IPO", "Heap", "Heap & Priority Queue", "Hard",
    ["Top Interview"], ["Google", "Amazon"],
    [["k", "int"], ["w", "int"], ["profits", "int[]"], ["capital", "int[]"], "int"],
    "Pick at most k distinct projects to maximize your final capital starting from initial capital w.",
    [["[2,0,[1,2,3],[0,1,1]]", "4"], ["[3,0,[1,2,3],[0,1,2]]", "6"]],
    "O(n log n)", "O(n)"
  ],
  [
    "find-k-pairs-with-smallest-sums", "Find K Pairs with Smallest Sums", "Heap", "Heap & Priority Queue", "Medium",
    ["Top Interview"], ["Google", "LinkedIn"],
    [["nums1", "int[]"], ["nums2", "int[]"], ["k", "int"], "int[][]"],
    "Given two sorted arrays nums1 and nums2, return the k pairs (u, v) with the smallest sums.",
    [["[[1,7,11],[2,4,6],3]", "[[1,2],[1,4],[1,6]]"], ["[[1,1,2],[1,2,3],2]", "[[1,1],[1,1]]"]],
    "O(k log k)", "O(k)"
  ],
  [
    "reorganize-string", "Reorganize String", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Amazon", "Google"],
    [["s", "string"], "string"],
    "Rearrange characters of s so that any two adjacent characters are not the same, or return \"\" if impossible.",
    [["[\"aab\"]", "\"aba\""], ["[\"aaab\"]", "\"\""]],
    "O(n)", "O(1)"
  ],
  [
    "top-k-frequent-words", "Top K Frequent Words", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Amazon", "Bloomberg"],
    [["words", "string[]"], ["k", "int"], "string[]"],
    "Return the k most frequent strings sorted by frequency descending, then lexicographically.",
    [["[[\"i\",\"love\",\"leetcode\",\"i\",\"love\",\"coding\"],2]", "[\"i\",\"love\"]"], ["[[\"the\",\"day\",\"is\",\"sunny\",\"the\",\"the\",\"the\",\"sunny\",\"is\",\"is\"],4]", "[\"the\",\"is\",\"sunny\",\"day\"]"]],
    "O(n log k)", "O(n)"
  ],
  [
    "kth-smallest-element-in-a-sorted-matrix", "Kth Smallest Element in a Sorted Matrix", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Meta", "Google"],
    [["matrix", "int[][]"], ["k", "int"], "int"],
    "Given an n x n matrix where each row and column is sorted ascending, return the kth smallest element.",
    [["[[[1,5,9],[10,11,13],[12,13,15]],8]", "13"], ["[[[-5]],1]", "-5"]],
    "O(k log n)", "O(n)"
  ],
  [
    "meeting-rooms-iii", "Meeting Rooms III", "Heap", "Heap & Priority Queue", "Hard",
    ["DSA 300"], ["Google"],
    [["n", "int"], ["meetings", "int[][]"], "int"],
    "Return the number of the room (0 to n-1) that held the most meetings using delayed scheduling when full.",
    [["[2,[[0,10],[1,5],[2,7],[3,4]]]", "0"], ["[3,[[1,20],[2,10],[3,5],[4,9],[6,8]]]", "1"]],
    "O(m log m)", "O(n)"
  ],
  [
    "single-threaded-cpu", "Single-Threaded CPU", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Google"],
    [["tasks", "int[][]"], "int[]"],
    "Given tasks [enqueueTime, processingTime], return the order in which a single-threaded CPU processes the tasks.",
    [["[[[1,2],[2,4],[3,2],[4,1]]]", "[0,2,3,1]"], ["[[[7,10],[7,12],[7,5],[7,4],[7,2]]]", "[4,3,2,0,1]"]],
    "O(n log n)", "O(n)"
  ],
  [
    "trapping-rain-water-ii", "Trapping Rain Water II", "Heap", "Heap & Priority Queue", "Hard",
    ["DSA 300"], ["Google"],
    [["heightMap", "int[][]"], "int"],
    "Given an m x n integer matrix heightMap representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap.",
    [["[[[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]]", "4"], ["[[[3,3,3],[3,1,3],[3,3,3]]]", "2"]],
    "O(m*n log(m*n))", "O(m*n)"
  ],
  [
    "longest-happy-string", "Longest Happy String", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Microsoft"],
    [["a", "int"], ["b", "int"], ["c", "int"], "string"],
    "Return the longest possible string using at most a 'a's, b 'b's, and c 'c's with no three consecutive identical characters.",
    [["[1,1,7]", "\"ccaccbcc\""], ["[7,1,0]", "\"aabaa\""]],
    "O(a+b+c)", "O(1)"
  ],
  [
    "furthest-building-you-can-reach", "Furthest Building You Can Reach", "Heap", "Heap & Priority Queue", "Medium",
    ["DSA 300"], ["Google"],
    [["heights", "int[]"], ["bricks", "int"], ["ladders", "int"], "int"],
    "Return the furthest building index (0-indexed) you can reach using the given bricks and ladders optimally.",
    [["[[4,2,7,6,9,14,12],5,1]", "4"], ["[[4,12,2,7,3,18,20,3,19],10,2]", "7"]],
    "O(n log L)", "O(L)"
  ]
];

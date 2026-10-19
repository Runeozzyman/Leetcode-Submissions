class Solution:
    def targetIndices(self, nums: list[int], target: int) -> list[int]:
        left = right = 0

        for num in nums:
            if num <= target:
                right += 1
                if num < target:
                    left += 1
            
        return list(range(left, right))
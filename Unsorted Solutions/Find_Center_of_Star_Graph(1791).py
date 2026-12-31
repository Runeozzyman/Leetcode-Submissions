class Solution:
    def findCenter(self, edges: list[list[int]]) -> int:
        seen = set()
        
        for edge in edges:
            for num in edge:
                if num in seen:
                    return num
                seen.add(num)
        
        return 0
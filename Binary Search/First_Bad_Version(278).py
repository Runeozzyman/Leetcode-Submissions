# The isBadVersion API is already defined for you.
# def isBadVersion(version: int) -> bool:

class Solution:
    def firstBadVersion(self, n: int) -> int:
        l = 1
        r = n

        if isBadVersion(l) == True:
            return 1
        if isBadVersion(n) == False:
            return None

        while l < r:
            mid = (l+r)//2
            if isBadVersion(mid) == True:
                r = mid
            else: l = mid + 1
        
        return l
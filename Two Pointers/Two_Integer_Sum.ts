class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {

        let l = 0
        let r = numbers.length - 1

        let res = [];

        while (l < r){
            if (numbers[l] + numbers[r] == target){
                res = [l+1,r+1]
                return res;
            } 
            else if (numbers[l] + numbers[r] > target){
                r--;
            } else l++;
        }

        return res;
    }   
}

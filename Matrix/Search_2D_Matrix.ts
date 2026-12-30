class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const m = matrix.length;
        const n = matrix[0].length;

        let r = 0;
        let c = n-1;

        //staircase search
        while(r < m && c >= 0){
            if(matrix[r][c] > target){
                c--;
            } else if (matrix[r][c] < target){
                r++;
            } else{
                return true;
            }
            
        } 

        return false;
    }
}

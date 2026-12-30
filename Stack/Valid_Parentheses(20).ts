class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {

        const dict = {
            '{':'}',
            '[':']',
            '(':')'
        };

        const stack: string[] = [];

        for(let char of s){
            if(char in dict){
                stack.push(char)
                continue;
            }
            if (char == dict[stack[stack.length - 1]]){
                stack.pop();
            } else return false;
            

        }

        return stack.length == 0;



    }
}

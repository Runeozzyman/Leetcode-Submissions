class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const maxPQ = new MaxPriorityQueue();

        for (const stone of stones){
            maxPQ.enqueue(stone);
        }

        while (maxPQ.size() > 1){
            const s1 = maxPQ.dequeue();
            const s2 = maxPQ.dequeue();

            if (s1 !== s2){
                maxPQ.enqueue(s1 - s2);
            }
        }

        return maxPQ.size() === 1 ? maxPQ.dequeue() : 0;
    }
}
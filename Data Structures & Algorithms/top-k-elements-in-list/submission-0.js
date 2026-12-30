class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let mpp = new Map();
        for (let i = 0; i < nums.length; i++) {
            mpp.set(nums[i], (mpp.get(nums[i]) || 0) + 1);
        }
        
        const buckets = [];
        for(let i=0;i<=nums.length;i++){
            buckets.push([]);
        }

        for(const [num,cnt] of mpp){
            buckets[cnt].push(num);
        }
        const res  = [];
        for(let i=nums.length;i>0;i--){
            for (const num of buckets[i]) {
                res.push(num);
                if (res.length === k) return res;
            }
        }
        return res;
    }
}

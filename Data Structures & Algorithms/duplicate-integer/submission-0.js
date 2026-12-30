class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const mpp = new Map();
        for(let i=0;i<nums.length;i++){
            if(mpp.get(nums[i])){
                
                return true;
            }
            mpp.set(nums[i],(mpp.get(nums[i]) || 0)+1);
        }
        return false;
    }
}

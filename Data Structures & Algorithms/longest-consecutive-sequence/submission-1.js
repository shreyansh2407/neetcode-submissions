class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let mpp = new Map();
        for(let i=0;i<nums.length;i++){
            mpp.set(nums[i],(mpp.get(nums[i]) || 0) +1);
        }

        let cnt = 0;
        let maxi = 0;
        for(let i=0;i<nums.length;i++){
            let prev = nums[i]-1;
            while(true){
                if(!mpp.has(prev)){
                    break;
                }
                cnt++;
                maxi = Math.max(maxi,cnt);
                prev = prev-1;
            }
            console.log(i,cnt,maxi);
            cnt = 0;
        }
        return nums.length === 0  ? 0 : maxi+1;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);


        let cnt = 0;
        let maxi = 0;
        for(let i=0;i<nums.length;i++){
            if(set.has(nums+1)) continue;
            let prev = nums[i]-1;
            while(true){
                if(!set.has(prev)){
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

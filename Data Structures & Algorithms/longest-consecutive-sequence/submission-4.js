class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);


        
        let maxi = 0;
        for(let i=0;i<nums.length;i++){
            if(set.has(nums[i]+1)) continue;
            let prev = nums[i]-1;
            let cnt = 1;
            while(set.has(prev)){
                
                cnt++;
               
                prev = prev-1;
            }
             maxi = Math.max(maxi,cnt);
            console.log(i,cnt,maxi);
            
        }
        return maxi;
    }
}

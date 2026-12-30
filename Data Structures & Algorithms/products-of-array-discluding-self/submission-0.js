class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let cnt = 0;
        let prod = 1;
        for(let i=0;i<nums.length;i++){
            if(nums[i]===0) cnt++;
            else{
                prod*=nums[i];
            }
        }
        let result = [];
        for(let i=0;i<nums.length;i++){
            //if cnt is greater than one 
            if(cnt>1) result.push(0);
            //if cnt is equal to one then all of them is zero and at zero is the product 
            else if(cnt==1){
                if(nums[i]===0) result.push(prod);
                else result.push(0);
            }

            else{
                result.push(prod/nums[i]);
            }


        }
        return result;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const indexed = nums.map((value,index)=>[value,index]);
        indexed.sort((a,b)=>a[0]-b[0]);
        let i = 0;
        let j = nums.length-1;
        while(i<j){
            if(indexed[i][0]+indexed[j][0]==target){
                return [indexed[i][1],indexed[j][1]];
            }
            else if(indexed[i][0]+indexed[j][0]>target){
                j--;
            }
            else{
                i++;
            }
        }
        return [];
    }
}

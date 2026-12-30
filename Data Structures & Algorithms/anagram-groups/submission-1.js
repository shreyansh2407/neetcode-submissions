class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const mpp = new Map();
        for(const str of strs){
            const cnt  =  new Array(26).fill(0);

            for(let i=0;i<str.length;i++){
                cnt[str.charCodeAt(i) - 97]++;
            }

            const key = cnt.join('#');

            if(!mpp.has(key)) mpp.set(key,[]);
            mpp.get(key).push(str);
        }
        return [...mpp.values()];
    }
}

class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
       const encoded = strs.map((val)=> `${val.length}#${val}`).join("");
       return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        
        let i = 0;
        let ans = [];
        while(i<str.length){
            let j = str.indexOf("#",i);
            const length = Number(str.slice(i,j));
            const wordStart = j+1
            const wordEnd = wordStart + length;
            ans.push(str.slice(wordStart,wordEnd));
            i = wordEnd;
             
        }
        return ans;
    }
}

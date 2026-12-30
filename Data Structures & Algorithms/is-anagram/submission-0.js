class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!=t.length) return false;
        const a = new Map();
        const b = new Map();
        for(let i=0;i<s.length;i++){
            a.set(s[i],(a.get(s[i]) || 0)+1);
        }
        for(let i=0;i<t.length;i++){
            b.set(t[i],(b.get(t[i]) || 0)+1);
        }
        
        for(let i=0;i<s.length;i++){
            if(a.get(s[i])!=b.get(s[i])) return false;
        }
        return true;
    }
}

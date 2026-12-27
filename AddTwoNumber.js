/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    let carry = 0;
    let dummyHead = new ListNode();
    let curr = dummyHead;
        for(let i =0; i<(l1.length || l2.length); i++){
            let x = l1[i] || 0;
            let y = l2[i] || 0;
            let add = x + y + carry;
            if(add>9){
                curr.next = new ListNode(Number(String(add).slice(-1)));
                carry = 1;
            } else {   
            curr.next= new ListNode(add);
            }
            curr = curr.next;
        }
    return dummyHead.next;
};
console.log(addTwoNumbers([2,4,3],
[5,6,4]));
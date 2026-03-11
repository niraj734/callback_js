function add(a,b)
{
    return a+b;
}
function sub(a,b)
{
    return b-a;
}
function cal(a,b,callback)
{
    return callback(a,b) // as we know that callback functions are called inside higher order function
}
console.log(cal(10,20,add));
console.log(cal(10,20,sub));

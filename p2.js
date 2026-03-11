function sub(a,b)
{
    return a-b;
}
//so we are writing the function below is because this functions main goal is to print the output of the functionthat is passed as a parameter to this function

function calc(a,b,callback)
{
    console.log(callback(a,b));
    

}
calc(10,20,sub);



// //que1.***************Armstrong no***************************   

//  var num:number=Number(prompt("enter the n:"))
//  var sum1:number=0
//    var p:number=num;
//    while(num>0)
// {
//    var rem:number=num%10;
//     sum1=sum1+rem*rem*rem;
//     num=Math.floor(num/10);
// }
// if(p==sum1)
// {
//     console.log("armstrong no");
// }
// else{
//    console.log(" not armstrong no");
// }

// //que2.*******prime no*****************************************

// var n:number=Number(prompt("enter the n:"))
// var flag:number=0

//  if(n==0 || n==1)
//  {
//      console.log("consonant");
    
//  }
//  for( var i=2;i<=n/2;i++) 
//  {
//      if(n%i==0)
//      {
//          flag=1;
//          break;
//      }
//  }
//  if(flag==0)
//  {
   
//       console.log("this is prime");
//  }
//  else
//  {
//       console.log("this is not prime");
//  }

//que3.*******prime fact*************************************************

//  var n:number=Number(prompt("enter the n:"))

//     for(var i=2;i<n;i++)
//     {
//         while(n%i==0)
//         {
//             console.log("prime fact is"+i); 
//             n=n/i;  
//         }
//     }

//que4.Write a C program to calculate sum of digits of a number.**********************************

// var num:number = Number(prompt("Enter the number:"));
// var sum :number= 0;

// while (num > 0) {
//     var digit:number = num % 10  
//     sum = sum + digit       
//     num =Math.floor(num / 10)   
                   
// }
//  console.log("Sum of digits = " + sum);

//que5.Write a C program to enter a number and print its reverse.***************************************

// var n :number= Number(prompt("Enter the number:"));
// var rev:number = 0;
// var rem;

// while (n > 0) {
//     rem = n % 10;               
//     rev = rev * 10 + rem;        
//     n = Math.floor(n / 10);       
// }

// console.log("Reverse digit is " + rev);

//que6.Write a C program to calculate factorial of a number.********************************

//  var n :number= Number(prompt("Enter the digit:"));
//  var  fact:number=1;
   
//     while(n>0)
//     {
//         fact=fact*n;
//         n--;
//     }
//     console.log("factorial is="+fact);

//que7.Write a C program to check whether a number is palindrome or not.************************************

// var num:number=Number(prompt("enter the digit:"))
// var last
// var first
//  if(num<0)
    
//     {
//         num=-num;                  
//     }
//     last=num%10;

//     while(num>10)
//     {
//         num=Math.floor(num / 10)
//     }
//     first=num;

//     console.log("first digit"+first);
//     console.log("last digit"+last);

//     if(first==last)
//     {
//         console.log("digit is palindrome") 
//     }
//     else
//     {
//              console.log("digit is not palindrome") 
//     }

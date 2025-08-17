for(row=1;row<=4;row++)
{
    str='';
    for(col=1;col<=5;col++)
    {
        if(row==1 && col==3 || row==2 && col==2 || row==2 && col==4 || row==3 && col==3)
        {
            str+='  ';
        }else{
            str+=' *';
        }
    }
    console.log(str)
}
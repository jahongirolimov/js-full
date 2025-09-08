### Condition operators
1. if else
2. switch case
3. ternary

<hr>

### Loops
- for
```
for (let n = 0; n < 10; n++ ){
    console.log(n)
}

```

- for/in
```
1.for/in arrayning ichidagi elementlarni indexlarini chiqarib beradi

2.for/of objectninng propertylarini chiqarib beradi
–––––––––––––––––––––––––––––––––––––––––––––––– 
1 - qoidaga misol
arr=["1","2","3","4"];
for(let key in arr){
  console.log(key)
}
–––––––––––––––––––––––––––––––––––––––––––––––––

2 - qoidaga misol [] dotnation ornida qollanilgan

const frontend={
    technalogies:["html", "css"," scss","js" ],
    api:"aplication programming interface",
    figma:"ui/ux tools",
    codeEditor:"vscode,sublime,webstorm",
    extensions:"prettier",
    github:""
}


for(let key in frontend){
    console.log(`${key}: `, frontend[key])
}

```
- for/of

```

1. for/of arrayning elementlarini chiqarib beradi

––––––––––––––––––
arr=["1","2","3","4"];
for(let key of arr){
  console.log(key)
}
––––––––––––––––––

for(let i=0;i<arr.length;i++){
console.log(arr[i])
}


```

- while
```
let n = 0;

while (n<10){

    n++;

    console.log(n);
}

```

- do while
```

let n = 0;

do{

    n++;
    console.log(n);

} while(n<20);

```

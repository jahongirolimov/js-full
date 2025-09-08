## Dom

1. selectors

```

querySelector

querySelectorAll

––––––––––––––––––––––––––
getElementsByClassname

getElemenstByTagName

getElementsByName

getElementById

```

2. HtmlCollection vs NodeList

```

- querySelectorAll -> NodeList

- getElementsByName -> HtmlCollection

```

3. Attributes

```

getAttribute(name)

setAttribute(name , value )

hasAttribute(name) / boolean

```

4. classList-> DomTokenList(array)


```

- .add("className1", "className2","className3")

- .remove("className1","className2","className3")

- .contains("className1") // boolean

- .toggle("className1") // true then false else true 


```

## Dom 

### Dynamically dom manupulation

- createElement('tagName') // htmlda yangi elemnt qurib beradi

- createTextNode()
 
- appendChild(element)  //  append(element )

```
elementni oxiridan   qoshib beradi
```

- prepend(element)  //  prependChild(element)

```
elementni boshidan   qoshib beradi

```
- after / before

```  ater elemetndan keyin before elmentdan oldin
```

- innerHtml()

- textContent()

- createDocumentFragment()

- parentNode.removeChild(childNode)

-  maping

### DOM event


- on // addEventListener

#### on mouse

- click
- dblClick
- mouseLeave
- mouseOver
- mouseMove


#### on keyboard

- keyDown
- keyUp
- keyPress

#### Browser / window events
-  DOMContentLoaded / loaded
- scroll 
- resize


#### maping

- forEach
- map 
- filter
- reduce
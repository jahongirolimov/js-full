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

1. dynamically dom manupulation

- createElement()

- createTextNode()
 
- appendChild()

- append()

- prepend()

- innerHtml()

- textContent()

- createDocumentFragment()

- parentNode.removeChild(childNode)
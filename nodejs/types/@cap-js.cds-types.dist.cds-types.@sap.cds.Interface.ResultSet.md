[**CAP Node.js API**](index.md)

***

[CAP Node.js API](index.md) / [@cap-js/cds-types/dist/cds-types](@cap-js.cds-types.dist.cds-types.md) / [@sap/cds](@cap-js.cds-types.dist.cds-types.@sap.cds.md) / ResultSet

# Interface: ResultSet

## Extends

- `Array`\<`object`\>

## Indexable

```ts
[n: number]: object
```

## Properties

<a id="api-unscopables"></a>

### \[unscopables\]

```ts
readonly [unscopables]: {
[key: number]: boolean | undefined;
  [iterator]?: boolean;
  [unscopables]?: boolean;
  at?: boolean;
  concat?: boolean;
  copyWithin?: boolean;
  entries?: boolean;
  every?: boolean;
  fill?: boolean;
  filter?: boolean;
  find?: boolean;
  findIndex?: boolean;
  findLast?: boolean;
  findLastIndex?: boolean;
  flat?: boolean;
  flatMap?: boolean;
  forEach?: boolean;
  includes?: boolean;
  indexOf?: boolean;
  join?: boolean;
  keys?: boolean;
  lastIndexOf?: boolean;
  length?: boolean;
  map?: boolean;
  pop?: boolean;
  push?: boolean;
  reduce?: boolean;
  reduceRight?: boolean;
  reverse?: boolean;
  shift?: boolean;
  slice?: boolean;
  some?: boolean;
  sort?: boolean;
  splice?: boolean;
  toLocaleString?: boolean;
  toReversed?: boolean;
  toSorted?: boolean;
  toSpliced?: boolean;
  toString?: boolean;
  unshift?: boolean;
  values?: boolean;
  with?: boolean;
};
```

Is an object whose properties have the value 'true'
when they will be absent when used in a 'with' statement.

#### Index Signature

```ts
[key: number]: boolean | undefined
```

#### \[iterator\]?

```ts
[iterator]?: boolean;
```

#### \[unscopables\]?

```ts
readonly [unscopables]?: boolean;
```

Is an object whose properties have the value 'true'
when they will be absent when used in a 'with' statement.

#### at?

```ts
at?: boolean;
```

#### concat?

```ts
concat?: boolean;
```

#### copyWithin?

```ts
copyWithin?: boolean;
```

#### entries?

```ts
entries?: boolean;
```

#### every?

```ts
every?: boolean;
```

#### fill?

```ts
fill?: boolean;
```

#### filter?

```ts
filter?: boolean;
```

#### find?

```ts
find?: boolean;
```

#### findIndex?

```ts
findIndex?: boolean;
```

#### findLast?

```ts
findLast?: boolean;
```

#### findLastIndex?

```ts
findLastIndex?: boolean;
```

#### flat?

```ts
flat?: boolean;
```

#### flatMap?

```ts
flatMap?: boolean;
```

#### forEach?

```ts
forEach?: boolean;
```

#### includes?

```ts
includes?: boolean;
```

#### indexOf?

```ts
indexOf?: boolean;
```

#### join?

```ts
join?: boolean;
```

#### keys?

```ts
keys?: boolean;
```

#### lastIndexOf?

```ts
lastIndexOf?: boolean;
```

#### length?

```ts
length?: boolean;
```

Gets or sets the length of the array. This is a number one higher than the highest index in the array.

#### map?

```ts
map?: boolean;
```

#### pop?

```ts
pop?: boolean;
```

#### push?

```ts
push?: boolean;
```

#### reduce?

```ts
reduce?: boolean;
```

#### reduceRight?

```ts
reduceRight?: boolean;
```

#### reverse?

```ts
reverse?: boolean;
```

#### shift?

```ts
shift?: boolean;
```

#### slice?

```ts
slice?: boolean;
```

#### some?

```ts
some?: boolean;
```

#### sort?

```ts
sort?: boolean;
```

#### splice?

```ts
splice?: boolean;
```

#### toLocaleString?

```ts
toLocaleString?: boolean;
```

#### toReversed?

```ts
toReversed?: boolean;
```

#### toSorted?

```ts
toSorted?: boolean;
```

#### toSpliced?

```ts
toSpliced?: boolean;
```

#### toString?

```ts
toString?: boolean;
```

#### unshift?

```ts
unshift?: boolean;
```

#### values?

```ts
values?: boolean;
```

#### with?

```ts
with?: boolean;
```

#### Inherited from

`Array.[unscopables]`

***

<a id="api-length"></a>

### length

```ts
length: number;
```

Gets or sets the length of the array. This is a number one higher than the highest index in the array.

#### Inherited from

`Array.length`

## Methods

<a id="api-iterator"></a>

### \[iterator\]()

```ts
[iterator](): ArrayIterator<object>;
```

Iterator

#### Returns

`ArrayIterator`\<`object`\>

#### Inherited from

`Array.[iterator]`

***

<a id="api-at"></a>

### at()

```ts
at(index: number): object | undefined;
```

Returns the item located at the specified index.

#### Parameters

##### index

`number`

The zero-based index of the desired code unit. A negative index will count back from the last item.

#### Returns

`object` \| `undefined`

#### Inherited from

`Array.at`

***

<a id="api-concat"></a>

### concat()

#### Call Signature

```ts
concat(...items: ConcatArray<object>[]): object[];
```

Combines two or more arrays.
This method returns a new array without modifying any existing arrays.

##### Parameters

###### items

...`ConcatArray`\<`object`\>[]

Additional arrays and/or items to add to the end of the array.

##### Returns

`object`[]

##### Inherited from

`Array.concat`

#### Call Signature

```ts
concat(...items: (object | ConcatArray<object>)[]): object[];
```

Combines two or more arrays.
This method returns a new array without modifying any existing arrays.

##### Parameters

###### items

...(`object` \| `ConcatArray`\<`object`\>)[]

Additional arrays and/or items to add to the end of the array.

##### Returns

`object`[]

##### Inherited from

`Array.concat`

***

<a id="api-copywithin"></a>

### copyWithin()

```ts
copyWithin(
   target: number, 
   start: number, 
   end?: number
): this;
```

Returns the this object after copying a section of the array identified by start and end
to the same array starting at position target

#### Parameters

##### target

`number`

If target is negative, it is treated as length+target where length is the
length of the array.

##### start

`number`

If start is negative, it is treated as length+start. If end is negative, it
is treated as length+end.

##### end?

`number`

If not specified, length of the this object is used as its default value.

#### Returns

`this`

#### Inherited from

`Array.copyWithin`

***

<a id="api-entries"></a>

### entries()

```ts
entries(): ArrayIterator<[number, object]>;
```

Returns an iterable of key, value pairs for every entry in the array

#### Returns

`ArrayIterator`\<\[`number`, `object`\]\>

#### Inherited from

`Array.entries`

***

<a id="api-every"></a>

### every()

#### Call Signature

```ts
every<S extends object>(predicate: (value: object, index: number, array: object[]) => value is S, thisArg?: any): this is S[];
```

Determines whether all the members of an array satisfy the specified test.

##### Type Parameters

<a id="api-s"></a>

###### S

`S` *extends* `object`

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `value is S`

A function that accepts up to three arguments. The every method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value false, or until the end of the array.

###### thisArg?

`any`

An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.

##### Returns

`this is S[]`

##### Inherited from

`Array.every`

#### Call Signature

```ts
every(predicate: (value: object, index: number, array: object[]) => unknown, thisArg?: any): boolean;
```

Determines whether all the members of an array satisfy the specified test.

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `unknown`

A function that accepts up to three arguments. The every method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value false, or until the end of the array.

###### thisArg?

`any`

An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.

##### Returns

`boolean`

##### Inherited from

`Array.every`

***

<a id="api-fill"></a>

### fill()

```ts
fill(
   value: object, 
   start?: number, 
   end?: number
): this;
```

Changes all array elements from `start` to `end` index to a static `value` and returns the modified array

#### Parameters

##### value

`object`

value to fill array section with

##### start?

`number`

index to start filling the array at. If start is negative, it is treated as
length+start where length is the length of the array.

##### end?

`number`

index to stop filling the array at. If end is negative, it is treated as
length+end.

#### Returns

`this`

#### Inherited from

`Array.fill`

***

<a id="api-filter"></a>

### filter()

#### Call Signature

```ts
filter<S extends object>(predicate: (value: object, index: number, array: object[]) => value is S, thisArg?: any): S[];
```

Returns the elements of an array that meet the condition specified in a callback function.

##### Type Parameters

<a id="api-s-1"></a>

###### S

`S` *extends* `object`

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `value is S`

A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.

###### thisArg?

`any`

An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.

##### Returns

`S`[]

##### Inherited from

`Array.filter`

#### Call Signature

```ts
filter(predicate: (value: object, index: number, array: object[]) => unknown, thisArg?: any): object[];
```

Returns the elements of an array that meet the condition specified in a callback function.

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `unknown`

A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.

###### thisArg?

`any`

An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.

##### Returns

`object`[]

##### Inherited from

`Array.filter`

***

<a id="api-find"></a>

### find()

#### Call Signature

```ts
find<S extends object>(predicate: (value: object, index: number, obj: object[]) => value is S, thisArg?: any): S | undefined;
```

Returns the value of the first element in the array where predicate is true, and undefined
otherwise.

##### Type Parameters

<a id="api-s-2"></a>

###### S

`S` *extends* `object`

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `obj`: `object`[]) => `value is S`

find calls predicate once for each element of the array, in ascending
order, until it finds one where predicate returns true. If such an element is found, find
immediately returns that element value. Otherwise, find returns undefined.

###### thisArg?

`any`

If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.

##### Returns

`S` \| `undefined`

##### Inherited from

`Array.find`

#### Call Signature

```ts
find(predicate: (value: object, index: number, obj: object[]) => unknown, thisArg?: any): object | undefined;
```

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `obj`: `object`[]) => `unknown`

###### thisArg?

`any`

##### Returns

`object` \| `undefined`

##### Inherited from

`Array.find`

***

<a id="api-findindex"></a>

### findIndex()

```ts
findIndex(predicate: (value: object, index: number, obj: object[]) => unknown, thisArg?: any): number;
```

Returns the index of the first element in the array where predicate is true, and -1
otherwise.

#### Parameters

##### predicate

(`value`: `object`, `index`: `number`, `obj`: `object`[]) => `unknown`

find calls predicate once for each element of the array, in ascending
order, until it finds one where predicate returns true. If such an element is found,
findIndex immediately returns that element index. Otherwise, findIndex returns -1.

##### thisArg?

`any`

If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.

#### Returns

`number`

#### Inherited from

`Array.findIndex`

***

<a id="api-findlast"></a>

### findLast()

#### Call Signature

```ts
findLast<S extends object>(predicate: (value: object, index: number, array: object[]) => value is S, thisArg?: any): S | undefined;
```

Returns the value of the last element in the array where predicate is true, and undefined
otherwise.

##### Type Parameters

<a id="api-s-3"></a>

###### S

`S` *extends* `object`

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `value is S`

findLast calls predicate once for each element of the array, in descending
order, until it finds one where predicate returns true. If such an element is found, findLast
immediately returns that element value. Otherwise, findLast returns undefined.

###### thisArg?

`any`

If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.

##### Returns

`S` \| `undefined`

##### Inherited from

`Array.findLast`

#### Call Signature

```ts
findLast(predicate: (value: object, index: number, array: object[]) => unknown, thisArg?: any): object | undefined;
```

##### Parameters

###### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `unknown`

###### thisArg?

`any`

##### Returns

`object` \| `undefined`

##### Inherited from

`Array.findLast`

***

<a id="api-findlastindex"></a>

### findLastIndex()

```ts
findLastIndex(predicate: (value: object, index: number, array: object[]) => unknown, thisArg?: any): number;
```

Returns the index of the last element in the array where predicate is true, and -1
otherwise.

#### Parameters

##### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `unknown`

findLastIndex calls predicate once for each element of the array, in descending
order, until it finds one where predicate returns true. If such an element is found,
findLastIndex immediately returns that element index. Otherwise, findLastIndex returns -1.

##### thisArg?

`any`

If provided, it will be used as the this value for each invocation of
predicate. If it is not provided, undefined is used instead.

#### Returns

`number`

#### Inherited from

`Array.findLastIndex`

***

<a id="api-flat"></a>

### flat()

```ts
flat<A, D extends number = 1>(this: A, depth?: D): FlatArray<A, D>[];
```

Returns a new array with all sub-array elements concatenated into it recursively up to the
specified depth.

#### Type Parameters

<a id="api-a"></a>

##### A

`A`

<a id="api-d"></a>

##### D

`D` *extends* `number` = `1`

#### Parameters

##### this

`A`

##### depth?

`D`

The maximum recursion depth

#### Returns

`FlatArray`\<`A`, `D`\>[]

#### Inherited from

`Array.flat`

***

<a id="api-flatmap"></a>

### flatMap()

```ts
flatMap<U, This = undefined>(callback: (this: This, value: object, index: number, array: object[]) => U | readonly U[], thisArg?: This): U[];
```

Calls a defined callback function on each element of an array. Then, flattens the result into
a new array.
This is identical to a map followed by flat with depth 1.

#### Type Parameters

<a id="api-u"></a>

##### U

`U`

<a id="api-this"></a>

##### This

`This` = `undefined`

#### Parameters

##### callback

(`this`: `This`, `value`: `object`, `index`: `number`, `array`: `object`[]) => `U` \| readonly `U`[]

A function that accepts up to three arguments. The flatMap method calls the
callback function one time for each element in the array.

##### thisArg?

`This`

An object to which the this keyword can refer in the callback function. If
thisArg is omitted, undefined is used as the this value.

#### Returns

`U`[]

#### Inherited from

`Array.flatMap`

***

<a id="api-foreach"></a>

### forEach()

```ts
forEach(callbackfn: (value: object, index: number, array: object[]) => void, thisArg?: any): void;
```

Performs the specified action for each element in an array.

#### Parameters

##### callbackfn

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `void`

A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.

##### thisArg?

`any`

An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.

#### Returns

`void`

#### Inherited from

`Array.forEach`

***

<a id="api-includes"></a>

### includes()

```ts
includes(searchElement: object, fromIndex?: number): boolean;
```

Determines whether an array includes a certain element, returning true or false as appropriate.

#### Parameters

##### searchElement

`object`

The element to search for.

##### fromIndex?

`number`

The position in this array at which to begin searching for searchElement.

#### Returns

`boolean`

#### Inherited from

`Array.includes`

***

<a id="api-indexof"></a>

### indexOf()

```ts
indexOf(searchElement: object, fromIndex?: number): number;
```

Returns the index of the first occurrence of a value in an array, or -1 if it is not present.

#### Parameters

##### searchElement

`object`

The value to locate in the array.

##### fromIndex?

`number`

The array index at which to begin the search. If fromIndex is omitted, the search starts at index 0.

#### Returns

`number`

#### Inherited from

`Array.indexOf`

***

<a id="api-join"></a>

### join()

```ts
join(separator?: string): string;
```

Adds all the elements of an array into a string, separated by the specified separator string.

#### Parameters

##### separator?

`string`

A string used to separate one element of the array from the next in the resulting string. If omitted, the array elements are separated with a comma.

#### Returns

`string`

#### Inherited from

`Array.join`

***

<a id="api-keys"></a>

### keys()

```ts
keys(): ArrayIterator<number>;
```

Returns an iterable of keys in the array

#### Returns

`ArrayIterator`\<`number`\>

#### Inherited from

`Array.keys`

***

<a id="api-lastindexof"></a>

### lastIndexOf()

```ts
lastIndexOf(searchElement: object, fromIndex?: number): number;
```

Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.

#### Parameters

##### searchElement

`object`

The value to locate in the array.

##### fromIndex?

`number`

The array index at which to begin searching backward. If fromIndex is omitted, the search starts at the last index in the array.

#### Returns

`number`

#### Inherited from

`Array.lastIndexOf`

***

<a id="api-map"></a>

### map()

```ts
map<U>(callbackfn: (value: object, index: number, array: object[]) => U, thisArg?: any): U[];
```

Calls a defined callback function on each element of an array, and returns an array that contains the results.

#### Type Parameters

<a id="api-u-1"></a>

##### U

`U`

#### Parameters

##### callbackfn

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `U`

A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array.

##### thisArg?

`any`

An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.

#### Returns

`U`[]

#### Inherited from

`Array.map`

***

<a id="api-pop"></a>

### pop()

```ts
pop(): object | undefined;
```

Removes the last element from an array and returns it.
If the array is empty, undefined is returned and the array is not modified.

#### Returns

`object` \| `undefined`

#### Inherited from

`Array.pop`

***

<a id="api-push"></a>

### push()

```ts
push(...items: object[]): number;
```

Appends new elements to the end of an array, and returns the new length of the array.

#### Parameters

##### items

...`object`[]

New elements to add to the array.

#### Returns

`number`

#### Inherited from

`Array.push`

***

<a id="api-reduce"></a>

### reduce()

#### Call Signature

```ts
reduce(callbackfn: (previousValue: object, currentValue: object, currentIndex: number, array: object[]) => object): object;
```

Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

##### Parameters

###### callbackfn

(`previousValue`: `object`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `object`

A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.

##### Returns

`object`

##### Inherited from

`Array.reduce`

#### Call Signature

```ts
reduce(callbackfn: (previousValue: object, currentValue: object, currentIndex: number, array: object[]) => object, initialValue: object): object;
```

##### Parameters

###### callbackfn

(`previousValue`: `object`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `object`

###### initialValue

`object`

##### Returns

`object`

##### Inherited from

`Array.reduce`

#### Call Signature

```ts
reduce<U>(callbackfn: (previousValue: U, currentValue: object, currentIndex: number, array: object[]) => U, initialValue: U): U;
```

Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

##### Type Parameters

<a id="api-u-2"></a>

###### U

`U`

##### Parameters

###### callbackfn

(`previousValue`: `U`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `U`

A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.

###### initialValue

`U`

If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.

##### Returns

`U`

##### Inherited from

`Array.reduce`

***

<a id="api-reduceright"></a>

### reduceRight()

#### Call Signature

```ts
reduceRight(callbackfn: (previousValue: object, currentValue: object, currentIndex: number, array: object[]) => object): object;
```

Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

##### Parameters

###### callbackfn

(`previousValue`: `object`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `object`

A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.

##### Returns

`object`

##### Inherited from

`Array.reduceRight`

#### Call Signature

```ts
reduceRight(callbackfn: (previousValue: object, currentValue: object, currentIndex: number, array: object[]) => object, initialValue: object): object;
```

##### Parameters

###### callbackfn

(`previousValue`: `object`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `object`

###### initialValue

`object`

##### Returns

`object`

##### Inherited from

`Array.reduceRight`

#### Call Signature

```ts
reduceRight<U>(callbackfn: (previousValue: U, currentValue: object, currentIndex: number, array: object[]) => U, initialValue: U): U;
```

Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

##### Type Parameters

<a id="api-u-3"></a>

###### U

`U`

##### Parameters

###### callbackfn

(`previousValue`: `U`, `currentValue`: `object`, `currentIndex`: `number`, `array`: `object`[]) => `U`

A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.

###### initialValue

`U`

If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.

##### Returns

`U`

##### Inherited from

`Array.reduceRight`

***

<a id="api-reverse"></a>

### reverse()

```ts
reverse(): object[];
```

Reverses the elements in an array in place.
This method mutates the array and returns a reference to the same array.

#### Returns

`object`[]

#### Inherited from

`Array.reverse`

***

<a id="api-shift"></a>

### shift()

```ts
shift(): object | undefined;
```

Removes the first element from an array and returns it.
If the array is empty, undefined is returned and the array is not modified.

#### Returns

`object` \| `undefined`

#### Inherited from

`Array.shift`

***

<a id="api-slice"></a>

### slice()

```ts
slice(start?: number, end?: number): object[];
```

Returns a copy of a section of an array.
For both start and end, a negative index can be used to indicate an offset from the end of the array.
For example, -2 refers to the second to last element of the array.

#### Parameters

##### start?

`number`

The beginning index of the specified portion of the array.
If start is undefined, then the slice begins at index 0.

##### end?

`number`

The end index of the specified portion of the array. This is exclusive of the element at the index 'end'.
If end is undefined, then the slice extends to the end of the array.

#### Returns

`object`[]

#### Inherited from

`Array.slice`

***

<a id="api-some"></a>

### some()

```ts
some(predicate: (value: object, index: number, array: object[]) => unknown, thisArg?: any): boolean;
```

Determines whether the specified callback function returns true for any element of an array.

#### Parameters

##### predicate

(`value`: `object`, `index`: `number`, `array`: `object`[]) => `unknown`

A function that accepts up to three arguments. The some method calls
the predicate function for each element in the array until the predicate returns a value
which is coercible to the Boolean value true, or until the end of the array.

##### thisArg?

`any`

An object to which the this keyword can refer in the predicate function.
If thisArg is omitted, undefined is used as the this value.

#### Returns

`boolean`

#### Inherited from

`Array.some`

***

<a id="api-sort"></a>

### sort()

```ts
sort(compareFn?: (a: object, b: object) => number): this;
```

Sorts an array in place.
This method mutates the array and returns a reference to the same array.

#### Parameters

##### compareFn?

(`a`: `object`, `b`: `object`) => `number`

Function used to determine the order of the elements. It is expected to return
a negative value if the first argument is less than the second argument, zero if they're equal, and a positive
value otherwise. If omitted, the elements are sorted in ascending, UTF-16 code unit order.
```ts
[11,2,22,1].sort((a, b) => a - b)
```

#### Returns

`this`

#### Inherited from

`Array.sort`

***

<a id="api-splice"></a>

### splice()

#### Call Signature

```ts
splice(start: number, deleteCount?: number): object[];
```

Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.

##### Parameters

###### start

`number`

The zero-based location in the array from which to start removing elements.

###### deleteCount?

`number`

The number of elements to remove. Omitting this argument will remove all elements from the start
paramater location to end of the array. If value of this argument is either a negative number, zero, undefined, or a type
that cannot be converted to an integer, the function will evaluate the argument as zero and not remove any elements.

##### Returns

`object`[]

An array containing the elements that were deleted.

##### Inherited from

`Array.splice`

#### Call Signature

```ts
splice(
   start: number, 
   deleteCount: number, 
   ...items: object[]
): object[];
```

Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.

##### Parameters

###### start

`number`

The zero-based location in the array from which to start removing elements.

###### deleteCount

`number`

The number of elements to remove. If value of this argument is either a negative number, zero,
undefined, or a type that cannot be converted to an integer, the function will evaluate the argument as zero and
not remove any elements.

###### items

...`object`[]

Elements to insert into the array in place of the deleted elements.

##### Returns

`object`[]

An array containing the elements that were deleted.

##### Inherited from

`Array.splice`

***

<a id="api-tolocalestring"></a>

### toLocaleString()

#### Call Signature

```ts
toLocaleString(): string;
```

Returns a string representation of an array. The elements are converted to string using their toLocaleString methods.

##### Returns

`string`

##### Inherited from

`Array.toLocaleString`

#### Call Signature

```ts
toLocaleString(locales: string | string[], options?: NumberFormatOptions & DateTimeFormatOptions): string;
```

##### Parameters

###### locales

`string` \| `string`[]

###### options?

`NumberFormatOptions` & `DateTimeFormatOptions`

##### Returns

`string`

##### Inherited from

`Array.toLocaleString`

***

<a id="api-toreversed"></a>

### toReversed()

```ts
toReversed(): object[];
```

Returns a copy of an array with its elements reversed.

#### Returns

`object`[]

#### Inherited from

`Array.toReversed`

***

<a id="api-tosorted"></a>

### toSorted()

```ts
toSorted(compareFn?: (a: object, b: object) => number): object[];
```

Returns a copy of an array with its elements sorted.

#### Parameters

##### compareFn?

(`a`: `object`, `b`: `object`) => `number`

Function used to determine the order of the elements. It is expected to return
a negative value if the first argument is less than the second argument, zero if they're equal, and a positive
value otherwise. If omitted, the elements are sorted in ascending, UTF-16 code unit order.
```ts
[11, 2, 22, 1].toSorted((a, b) => a - b) // [1, 2, 11, 22]
```

#### Returns

`object`[]

#### Inherited from

`Array.toSorted`

***

<a id="api-tospliced"></a>

### toSpliced()

#### Call Signature

```ts
toSpliced(
   start: number, 
   deleteCount: number, 
   ...items: object[]
): object[];
```

Copies an array and removes elements and, if necessary, inserts new elements in their place. Returns the copied array.

##### Parameters

###### start

`number`

The zero-based location in the array from which to start removing elements.

###### deleteCount

`number`

The number of elements to remove.

###### items

...`object`[]

Elements to insert into the copied array in place of the deleted elements.

##### Returns

`object`[]

The copied array.

##### Inherited from

`Array.toSpliced`

#### Call Signature

```ts
toSpliced(start: number, deleteCount?: number): object[];
```

Copies an array and removes elements while returning the remaining elements.

##### Parameters

###### start

`number`

The zero-based location in the array from which to start removing elements.

###### deleteCount?

`number`

The number of elements to remove.

##### Returns

`object`[]

A copy of the original array with the remaining elements.

##### Inherited from

`Array.toSpliced`

***

<a id="api-tostring"></a>

### toString()

```ts
toString(): string;
```

Returns a string representation of an array.

#### Returns

`string`

#### Inherited from

`Array.toString`

***

<a id="api-unshift"></a>

### unshift()

```ts
unshift(...items: object[]): number;
```

Inserts new elements at the start of an array, and returns the new length of the array.

#### Parameters

##### items

...`object`[]

Elements to insert at the start of the array.

#### Returns

`number`

#### Inherited from

`Array.unshift`

***

<a id="api-values"></a>

### values()

```ts
values(): ArrayIterator<object>;
```

Returns an iterable of values in the array

#### Returns

`ArrayIterator`\<`object`\>

#### Inherited from

`Array.values`

***

<a id="api-with"></a>

### with()

```ts
with(index: number, value: object): object[];
```

Copies an array, then overwrites the value at the provided index with the
given value. If the index is negative, then it replaces from the end
of the array.

#### Parameters

##### index

`number`

The index of the value to overwrite. If the index is
negative, then it replaces from the end of the array.

##### value

`object`

The value to write into the copied array.

#### Returns

`object`[]

The copied array with the updated value.

#### Inherited from

`Array.with`

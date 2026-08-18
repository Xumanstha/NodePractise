# How Node.js Works - Backend Development Guide

A comprehensive learning project that covers fundamental Node.js backend concepts with practical examples. This project teaches you how Node.js works under the hood and provides essential knowledge for building scalable backend applications.

---

## 📚 Table of Contents

1. [Project Overview](#project-overview)
2. [Modules System](#modules-system)
3. [Event Emitters](#event-emitters)
4. [The Event Loop](#the-event-loop)
5. [Streams](#streams)
6. [Getting Started](#getting-started)
7. [Running Examples](#running-examples)

---

## 🎯 Project Overview

This project contains practical examples demonstrating the core concepts that make Node.js powerful for backend development:

- **Modular Architecture** - Code organization and reusability
- **Event-Driven Architecture** - Building responsive applications
- **Asynchronous Execution** - Non-blocking I/O operations
- **Efficient Data Handling** - Processing large files without memory issues

### Project Structure

```
├── modules.js           # Module system demonstrations
├── event.js             # Event Emitter patterns
├── event-loop.js        # Event loop and async execution
├── stream.js            # Stream processing
├── test-module-1.js     # Example module (class-based export)
├── test-module-2.js     # Example module (function-based export)
├── test-module-3.js     # Example module (function export with caching)
└── test-file.txt        # Sample data file
```

---

## 📦 Modules System

### What is a Module?

In Node.js, every file is a module. Modules allow you to write reusable code that can be imported in other files. Node.js uses the **CommonJS** module system.

### File: `modules.js`

This file demonstrates three ways to work with modules:

#### 1. **Using `module.exports` with Classes**

```javascript
// test-module-1.js
class Calculator {
    add(a, b) { return a + b; }
    multiply(a, b) { return a * b; }
}
module.exports = Calculator;

// modules.js
const C = require('./test-module-1');
const calculator = new C();
console.log(calculator.add(5, 3)); // Output: 8
```

**Key Concepts:**
- `module.exports` is used to export an entire module
- Useful for exporting classes, objects, or functions
- When imported, you get exactly what was exported

#### 2. **Using `exports` with Functions**

```javascript
// test-module-2.js
exports.add = (a, b) => a + b;
exports.multiply = (a, b) => a * b;

// modules.js
const calc2 = require('./test-module-2');
console.log(calc2.add(4, 5)); // Output: 9
```

**Key Concepts:**
- `exports` is a shorthand for adding properties to `module.exports`
- Useful for exporting multiple functions or values
- Each export becomes a property of the imported module

#### 3. **Module Caching**

```javascript
// test-module-3.js
console.log("hello from the module");
module.exports = () => console.log("log this beautiful text");

// modules.js
require("./test-module-3")();  // Runs and caches
require("./test-module-3")();  // Uses cache (doesn't re-run)
require("./test-module-3")();  // Uses cache (doesn't re-run)
```

**Key Concepts:**
- Modules are executed only once and then cached
- Subsequent `require()` calls use the cached version
- This improves performance and ensures consistent state

### When to Use What?

- Use `module.exports = Class` when exporting a single main export (class, function, or object)
- Use `exports.function = ...` when exporting multiple related utilities
- Never mix `module.exports` and `exports` in the same file

---

## ⚡ Event Emitters

### What is an Event Emitter?

Event Emitters are objects that emit named events which cause functions ("listeners") to be called. This is the foundation of Node.js's event-driven architecture.

### File: `event.js`

#### 1. **Creating Custom Event Emitters**

```javascript
const EventEmitter = require('events');

class Sales extends EventEmitter {
    constructor() {
        super();
    }
}

const myEmitter = new Sales();
```

**How it works:**
- Extend the `EventEmitter` class
- Call `super()` in the constructor
- Now your class can emit and listen to events

#### 2. **Listening to Events with `.on()`**

```javascript
myEmitter.on("newSale", () => {
    console.log("There was a new Sale!");
});

myEmitter.on("newSale", () => {
    console.log("Customer name: Jonas");
});

myEmitter.on("newSale", (stock) => {
    console.log(`There are now ${stock} items left in stock.`);
});
```

**Key Features:**
- Multiple listeners can listen to the same event
- Event listeners are executed in the order they were attached
- Listeners can accept arguments passed via `emit()`

#### 3. **Emitting Events with `.emit()`**

```javascript
myEmitter.emit("newSale", 9);
// Output:
// There was a new Sale!
// Customer name: Jonas
// There are now 9 items left in stock.
```

#### 4. **HTTP Server with Events**

```javascript
const server = http.createServer();

server.on("request", (req, res) => {
    console.log("Request Received");
    console.log(req.url);
    res.end('Request Received');
});

server.on('close', () => {
    console.log("Server Closed");
});

server.listen(8000, '127.0.0.1', () => {
    console.log("Waiting for requests......");
});
```

**Key Concepts:**
- HTTP servers are EventEmitters
- Multiple event types: `request`, `close`, `error`, etc.
- Each event can have multiple listeners
- This pattern enables responsive, scalable servers

### Event Emitter Patterns

```javascript
// Listen once then remove listener
emitter.once("event", callback);

// Remove a specific listener
emitter.off("event", callback);

// Get all listeners for an event
emitter.listeners("event");

// Remove all listeners
emitter.removeAllListeners("event");
```

---

## 🔄 The Event Loop

### What is the Event Loop?

The event loop is the heart of Node.js. It allows Node.js to perform non-blocking I/O operations despite JavaScript being single-threaded. Understanding the event loop is crucial for writing efficient backend code.

### File: `event-loop.js`

#### How the Event Loop Works

The event loop processes tasks in a specific order:

1. **Synchronous Code** - Executes first
2. **`process.nextTick()`** - Executes after current operation but before I/O
3. **Promises & Microtasks** - Execute before macrotasks
4. **Timers (`setTimeout`)** - Execute after timers expire
5. **I/O Operations** - File reads, network requests, etc.
6. **`setImmediate()`** - Executes after I/O phase

### Example Execution Order

```javascript
console.log("1. Top-level code");  // Runs first

setTimeout(() => console.log("2. Timer 0ms"), 0);  // Scheduled for timer phase

setImmediate(() => console.log("3. Immediate"));   // Scheduled for check phase

process.nextTick(() => console.log("4. nextTick")); // Runs after top-level code

fs.readFile("./test-file.txt", () => {             // Scheduled for I/O
    console.log("5. File read");
    setImmediate(() => console.log("6. Immediate inside I/O"));
});

// Output Order:
// 1. Top-level code
// 4. nextTick
// 2. Timer 0ms
// 3. Immediate
// 5. File read
// 6. Immediate inside I/O
```

#### Key Concepts

**1. Synchronous vs Asynchronous Execution**

```javascript
// Synchronous - blocks the thread
crypto.pbkdf2Sync('password', 'salt', 100000, 1024, 'sha512');
console.log("Password encrypted");  // Waits for above to complete

// Asynchronous - doesn't block the thread
crypto.pbkdf2('password', 'salt', 100000, 1024, 'sha512', () => {
    console.log("Password encrypted");  // Called when done
});
console.log("This runs immediately");  // Doesn't wait
```

**2. Thread Pool**

Node.js uses a thread pool for certain operations (file I/O, crypto, DNS, etc.). You can control its size:

```javascript
process.env.UV_THREADPOOL_SIZE = 4;  // Default is 4, can be increased
```

**Why this matters:**
- CPU-intensive operations should use async versions when possible
- Multiple I/O operations can run in parallel (up to thread pool size)
- Synchronous operations block the entire thread

**3. Measuring Async Performance**

```javascript
const start = Date.now();

crypto.pbkdf2Sync('password', 'salt', 100000, 1024, 'sha512');
console.log(Date.now() - start, "ms");  // Synchronous - takes ~500ms

crypto.pbkdf2('password', 'salt', 100000, 1024, 'sha512', () => {
    console.log(Date.now() - start, "ms");  // Async - faster overall throughput
});
```

### Why This Matters for Backend Development

- **Scalability**: Async operations allow one server to handle thousands of concurrent requests
- **Performance**: Non-blocking I/O prevents slowdowns from waiting for disk or network
- **User Experience**: Multiple clients get responsive servers instead of waiting in queues

---

## 📡 Streams

### What are Streams?

Streams are objects that let you read data from a source or write data to a destination in chunks. Instead of loading entire files into memory, streams process data piece by piece, making them ideal for handling large files.

### File: `stream.js`

#### Comparison: Three Approaches

**❌ Approach 1: Loading Entire File (Memory Inefficient)**

```javascript
fs.readFile('./test-file.txt', (err, data) => {
    if (err) console.log(err);
    res.end(data);
});
// Problem: Loads entire file into memory before sending
// Risk: Large files can crash the server or use excessive RAM
```

**✅ Approach 2: Readable Stream with Manual Writing**

```javascript
const readable = fs.createReadStream('test-file.txt');

readable.on('data', chunk => {
    res.write(chunk);  // Write chunk to response
});

readable.on('end', () => {
    res.end();  // Signal end of response
});

readable.on('error', err => {
    console.log(err);
    res.statusCode = 500;
    res.end("File not found");
});
```

**Problem**: Manual management is error-prone (backpressure handling, etc.)

**✅✅ Approach 3: Using Pipe (Most Elegant)**

```javascript
const readable = fs.createReadStream('test-file.txt');
readable.pipe(res);
// Syntax: readableSource.pipe(writeableDest)
```

**Advantages of Streams:**
- ✅ Memory efficient - doesn't load entire file
- ✅ Faster response times - data sent as it's read
- ✅ Automatic backpressure handling with `.pipe()`
- ✅ Handles errors gracefully

#### Stream Types

| Type | Description | Example |
|------|-------------|---------|
| **Readable** | Data can be read from | `fs.createReadStream()`, HTTP request |
| **Writable** | Data can be written to | `fs.createWriteStream()`, HTTP response |
| **Duplex** | Both readable and writable | TCP socket |
| **Transform** | Modifies data as it passes through | Compression, encryption |

#### Practical Stream Uses

```javascript
// Compress a file
fs.createReadStream('input.txt')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('input.txt.gz'));

// Upload file with progress tracking
readableStream.on('data', chunk => {
    uploadedBytes += chunk.length;
    console.log(`Uploaded: ${uploadedBytes} bytes`);
});
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** installed (v12 or higher recommended)
- Basic JavaScript knowledge
- A text editor or IDE

### Installation

1. **Clone or download the project:**
   ```bash
   cd /path/to/How-Node-Works-starter
   ```

2. **Verify all files are present:**
   ```bash
   ls -la
   ```

---

## ▶️ Running Examples

### 1. Understanding Modules

```bash
node modules.js
```

**Expected Output:**
```
8
9
hello from the module
log this beautiful text
log this beautiful text
log this beautiful text
```

**What you learn:**
- How to import and use different module patterns
- Module caching behavior

### 2. Event Emitters

```bash
node event.js
```

**Expected Output:**
```
There was a new Sale!
Costumer name: Jonas
There are now 9 items left in stock.
Waiting for requests......
```

The server will start listening on port 8000. Test it:

```bash
# In another terminal
curl http://localhost:8000
```

**What you learn:**
- Creating custom event emitters
- HTTP server event handling
- Multiple listeners on same event

### 3. Event Loop & Async Execution

```bash
node event-loop.js
```

**Expected Output Example:**
```
Hello from the top-level code
Timer 1 is finished
Immediate 1 is finished
I/O finished
Process.nexttick
Password encrypted (500+ ms)
Password encrypted (1000+ ms)
Password encrypted (1500+ ms)
Password encrypted (2000+ ms)
Immediate 2 is finished
Timer 2 is finished
Timer 3 is finished (3 seconds later)
```

**What you learn:**
- Event loop execution order
- Synchronous vs asynchronous operations
- How timers, I/O, and microtasks interact

### 4. Streams

```bash
node stream.js
```

The server will start on port 8000. Test it:

```bash
curl http://localhost:8000
```

**What you learn:**
- How streams efficiently handle data
- Pipe mechanism for chaining operations
- Memory-efficient file serving

---

## 📖 Key Takeaways

### For Backend Developers

1. **Always use async operations** - Synchronous operations block the event loop
2. **Understand the event loop** - Crucial for debugging performance issues
3. **Use streams for large data** - Prevents memory issues in production
4. **Modularize your code** - Makes testing and maintenance easier
5. **Leverage event emitters** - Natural fit for handling multiple concurrent requests

### Best Practices

```javascript
// ✅ Good - Async operation
fs.readFile('./file.txt', (err, data) => {
    if (err) console.error(err);
    // Process data
});

// ❌ Bad - Blocks event loop
const data = fs.readFileSync('./file.txt');

// ✅ Good - Efficient streaming
fs.createReadStream('./large-file.txt').pipe(res);

// ❌ Bad - Loads entire file into memory
fs.readFile('./large-file.txt', (err, data) => {
    res.end(data);
});
```

---

## 🔗 Further Learning Resources

### Official Documentation
- [Node.js Official Docs](https://nodejs.org/en/docs/)
- [Node.js Event Emitter API](https://nodejs.org/api/events.html)
- [Node.js Stream API](https://nodejs.org/api/stream.html)

### Topics to Explore Next
- **Express.js** - Web framework for building REST APIs
- **Databases** - MongoDB, PostgreSQL for data persistence
- **Middleware** - Processing pipeline for requests
- **Error Handling** - Try-catch, error callbacks
- **Testing** - Jest, Mocha for test-driven development
- **Async/Await** - Modern async patterns
- **Clustering** - Using multiple processes for performance

---

## 💡 Debugging Tips

### Check Event Loop Performance
```javascript
const start = Date.now();
// Your code here
console.log(`Took ${Date.now() - start}ms`);
```

### Monitor Event Loop Delay
```javascript
const startTime = Date.now();
setImmediate(() => {
    const lag = Date.now() - startTime;
    console.log(`Event loop lag: ${lag}ms`);
});
```

### Inspect Module Cache
```javascript
console.log(require.cache);  // Shows all cached modules
```

---

## ✅ Exercises

1. **Create a custom logger module** that exports logging functions
2. **Build an event-driven state machine** using EventEmitter
3. **Analyze event loop order** by adding console.logs to different async operations
4. **Handle large CSV file processing** using streams instead of fs.readFile()
5. **Create a task queue** using EventEmitter and async execution

---

## 📝 Notes

- This project uses CommonJS (`require`/`module.exports`) - modern Node.js also supports ES6 modules (`import`/`export`)
- The crypto operations in `event-loop.js` use the CPU thread pool
- HTTP servers in production should use frameworks like Express.js
- Always handle errors in async operations to prevent server crashes

---

## 🤝 Contributing

Want to add more examples? You can enhance this project by:
- Adding cluster mode examples
- Implementing worker threads
- Adding database examples
- Creating middleware patterns
- Building a simple REST API

---

**Happy Learning! 🎉 You now understand how Node.js works under the hood!**

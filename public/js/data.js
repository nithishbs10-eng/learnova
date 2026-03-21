// ===== DATA STORE =====
const LearnovaData = {
  languages: {
    c: { name: 'C', icon: '⚙️', color: '#00d4ff', levels: 100 },
    cpp: { name: 'C++', icon: '🔷', color: '#b14fff', levels: 100 },
    python: { name: 'Python', icon: '🐍', color: '#00ff88', levels: 100 },
  },

  difficultyRanges: {
    beginner: { start: 1, end: 33, label: 'Beginner' },
    intermediate: { start: 34, end: 66, label: 'Intermediate' },
    pro: { start: 67, end: 100, label: 'Pro' }
  },

  bossIndices: [33, 66, 100],

  // Hardcoded titles for levels (Basic to Intermediate)
  levelTitles: {
    c: [
      'Hello, World!', 'Variables', 'Data Types', 'Operators', 'Conditionals', 
      'Loops', 'Functions', 'Arrays', 'Pointers', 'Strings',
      'Structures', 'File I/O', 'Memory Allocation', 'Preprocessors', 'Bitwise Ops'
    ],
    cpp: [
      'Intro to C++', 'Classes & Objects', 'Inheritance', 'Polymorphism', 'STL Basics', 
      'Vectors', 'Iterators', 'Templates', 'Exception Handling', 'File Streams',
      'Move Semantics', 'Lambda Expressions', 'Smart Pointers', 'C++20 Features', 'Multi-threading'
    ],
    python: [
      'Python Basics', 'Variables & Types', 'Control Flow', 'Lists & Tuples', 'Dictionaries', 
      'Functions', 'Modules', 'File Handling', 'List Comprehensions', 'Lambda Functions',
      'Decorators', 'Generators', 'Error Handling', 'Unit Testing', 'Web Scraping'
    ],
  },

  // Expanded question banks organized by language and topic
  questionBank: {
    c: [
      { q: 'Which function is the entry point of a C program?', opts: ['start()', 'main()', 'init()', 'begin()'], ans: 1, hint: 'Every C program MUST have this function name.' },
      { q: 'What is the correct header file for printf?', opts: ['<stdio.h>', '<stdlib.h>', '<conio.h>', '<string.h>'], ans: 0, hint: 'The "io" stands for input/output.' },
      { q: 'Which symbol ends a statement in C?', opts: [':', '.', ';', ','], ans: 2, hint: 'It is a common mark in punctuation used to separate clauses.' },
      { q: 'Which data type stores a single character?', opts: ['string', 'char', 'int', 'text'], ans: 1, hint: 'It is the first four letters of "character".' },
      { q: 'What does sizeof(int) typically return on a 32-bit system?', opts: ['2', '4', '8', '1'], ans: 1 },
      { q: 'How do you declare a constant in C?', opts: ['const int x = 5;', 'constant x = 5;', 'let x = 5;', 'final int x = 5;'], ans: 0 },
      { q: 'Which operator is used for pointer declaration?', opts: ['&', '*', '#', '@'], ans: 1 },
      { q: 'What does malloc() do?', opts: ['Frees memory', 'Allocates memory', 'Copies memory', 'Clears memory'], ans: 1 },
      { q: 'Which loop checks the condition AFTER executing?', opts: ['for', 'while', 'do-while', 'foreach'], ans: 2 },
      { q: 'What is the index of the first element in a C array?', opts: ['1', '0', '-1', 'Depends on size'], ans: 1 },
      { q: 'Which format specifier prints an integer?', opts: ['%f', '%c', '%d', '%s'], ans: 2 },
      { q: 'What does the break statement do in a loop?', opts: ['Skips one iteration', 'Exits the loop', 'Restarts the loop', 'Pauses execution'], ans: 1 },
      { q: 'Which function reads formatted input in C?', opts: ['gets()', 'scanf()', 'read()', 'input()'], ans: 1 },
      { q: 'What is a segmentation fault?', opts: ['Syntax error', 'Access to invalid memory', 'Division by zero', 'Stack overflow'], ans: 1 },
      { q: 'How do you include a user-defined header file?', opts: ['#include <myfile.h>', '#include "myfile.h"', '#import myfile', 'include myfile.h'], ans: 1 },
      { q: 'What does NULL represent in C?', opts: ['Empty string', 'Zero pointer', 'Undefined value', 'True Boolean'], ans: 1 },
      { q: 'Which keyword is used to define a structure?', opts: ['class', 'struct', 'object', 'type'], ans: 1 },
      { q: 'What is the scope of a local variable?', opts: ['Entire program', 'Within its function', 'Within its file', 'All linked files'], ans: 1 },
      { q: 'What does the continue statement do?', opts: ['Exits the loop', 'Skips to next iteration', 'Stops the program', 'Pauses execution'], ans: 1 },
      { q: 'Which operator gives the address of a variable?', opts: ['*', '&', '#', '->'], ans: 1 },
      { q: 'Which storage class has global scope?', opts: ['extern', 'static', 'auto', 'register'], ans: 0 },
      { q: 'Which escape sequence represents a tab?', opts: ['\\n', '\\t', '\\a', '\\b'], ans: 1 },
      { q: 'What is the size of char in C?', opts: ['1 bit', '1 byte', '2 bytes', '4 bytes'], ans: 1 },
      { q: 'Which function initializes allocated memory to zero?', opts: ['malloc()', 'calloc()', 'realloc()', 'free()'], ans: 1 },
      { q: 'Which operator is used for logical AND?', opts: ['&', '|', '&&', '||'], ans: 2 },
      { q: 'What is volatile in C?', opts: ['Constant variable', 'Global variable', 'Can change unexpectedly', 'Pointer'], ans: 2 },
      { q: 'Which operator access member of struct via pointer?', opts: ['.', '->', '::', '::>'], ans: 1 },
      { q: 'What is the result of 5 / 2 in integer division?', opts: ['2.5', '2.0', '2', '3'], ans: 2 },
      { q: 'How do you declare a macro in C?', opts: ['const', '#macro', '#define', 'let'], ans: 2 },
      { q: 'Which function is used to compare strings?', opts: ['strcmp()', 'strmp()', 'string_cmp()', 'comp()'], ans: 0 },
      { q: 'What header is needed for string functions?', opts: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<conio.h>'], ans: 1 },
      { q: 'Which keyword can skip current loop iteration?', opts: ['break', 'stop', 'continue', 'skip'], ans: 2 },
      { q: 'What does the % sign represent in C?', opts: ['Division', 'Modulo (remainder)', 'Percentage', 'Bitwise'], ans: 1 },
      { q: 'Is C a case-sensitive language?', opts: ['Yes', 'No', 'Depends on compiler', 'Only for variables'], ans: 0 },
      { q: 'What is an array index?', opts: ['Value of element', 'Position of element', 'Size of element', 'Type of element'], ans: 1 },
      { q: 'Which function gets the length of a string?', opts: ['size()', 'length()', 'strlen()', 'count()'], ans: 2 },
      { q: 'What is a union in C?', opts: ['Struct type', 'Shared memory space', 'Array type', 'Pointer type'], ans: 1 },
      { q: 'Which operator is used for bitwise OR?', opts: ['||', '|', '&', '^'], ans: 1 },
      { q: 'What is the default return type of a function?', opts: ['void', 'char', 'int', 'float'], ans: 2 },
      { q: 'Which function frees allocated memory?', opts: ['clear()', 'delete()', 'free()', 'remove()'], ans: 2 },
      { q: 'What is a buffer overflow?', opts: ['Writing past array boundary', 'Fast input', 'Clear memory', 'Stack empty'], ans: 0 },
      { q: 'Which header is used for file operations?', opts: ['<stdio.h>', '<file.h>', '<stdlib.h>', '<conio.h>'], ans: 0 },
      { q: 'What is the purpose of realloc()?', opts: ['Frees memory', 'Changes size of allocated block', 'Allocates new block', 'Copies block'], ans: 1 },
      { q: 'Which operator is for bitwise XOR?', opts: ['&', '|', '^', '~'], ans: 2 },
      { q: 'What is a dangling pointer?', opts: ['Uninitialized pointer', 'Points to freed memory', 'Points to null', 'Points to function'], ans: 1 },
      { q: 'How to declare a function pointer?', opts: ['int *f();', 'int (*f)();', 'int f*;', 'void *f();'], ans: 1 },
      { q: 'What is a recursive function?', opts: ['Function that calls itself', 'Loops once', 'No return', 'Private function'], ans: 0 },
      { q: 'Which operator is used for shift left?', opts: ['>>', '<<', '<', '>'], ans: 1 },
      { q: 'What is the size of a pointer on 64-bit?', opts: ['4 bytes', '8 bytes', '16 bytes', '2 bytes'], ans: 1 },
      { q: 'Which function finds the first occurrence of a character?', opts: ['strstr()', 'strchr()', 'strcmp()', 'strlen()'], ans: 1 },
      { q: 'What is a void pointer?', opts: ['Points to nothing', 'Can point to any type', 'Illegal pointer', 'Function pointer'], ans: 1 },
      { q: 'Which keyword prevents a variable from being modified?', opts: ['static', 'extern', 'const', 'volatile'], ans: 2 },
      { q: 'What is a memory leak?', opts: ['Fast memory', 'Unreleased memory', 'Overflow', 'Seg fault'], ans: 1 },
      { q: 'How to define a string in C?', opts: ['string s;', 'char s[];', 'text s;', 'char *s;'], ans: 1 },
      { q: 'Which of these is a keyword?', opts: ['integer', 'string', 'volatile', 'boolean'], ans: 2 },
      { q: 'What represents the end of a string?', opts: ["'\\0'", "'\\n'", "'EOF'", "'\\t'"], ans: 0 },
      { q: 'Used for multi-line comments?', opts: ['//', '#', '/* */', '---'], ans: 2 }
    ],
    cpp: [
      { q: 'Which keyword is used to create a class in C++?', opts: ['struct', 'class', 'object', 'type'], ans: 1 },
      { q: 'What is the output stream object in C++?', opts: ['cin', 'cout', 'printf', 'output'], ans: 1 },
      { q: 'Which access specifier allows access only within the class?', opts: ['public', 'protected', 'private', 'internal'], ans: 2 },
      { q: 'What is polymorphism?', opts: ['Multiple inheritance', 'One interface, many forms', 'Data hiding', 'Memory allocation'], ans: 1 },
      { q: 'Which STL container uses key-value pairs?', opts: ['vector', 'list', 'map', 'set'], ans: 2 },
      { q: 'What keyword makes a function virtual?', opts: ['abstract', 'virtual', 'override', 'dynamic'], ans: 1 },
      { q: 'How do you allocate memory in C++?', opts: ['malloc()', 'new', 'alloc()', 'create()'], ans: 1 },
      { q: 'What is a constructor?', opts: ['A loop type', 'A function called on object creation', 'A variable type', 'A preprocessor directive'], ans: 1 },
      { q: 'Which operator is used for scope resolution?', opts: ['::', '->', '.', '::>'], ans: 0 },
      { q: 'What does the auto keyword do in C++11?', opts: ['Creates automatic variables', 'Deduces type automatically', 'Makes variables static', 'Creates pointers'], ans: 1 },
      { q: 'What is a destructor called by?', opts: ['The programmer explicitly', 'When object goes out of scope', 'At program start', 'Never'], ans: 1 },
      { q: 'Which container provides LIFO access?', opts: ['queue', 'deque', 'stack', 'vector'], ans: 2 },
      { q: 'What is encapsulation?', opts: ['Inheriting from multiple classes', 'Bundling data with methods', 'Using virtual functions', 'Template specialization'], ans: 1 },
      { q: 'What does the friend keyword do?', opts: ['Makes class abstract', 'Grants access to private members', 'Creates a subclass', 'Defines an interface'], ans: 1 },
      { q: 'What is a lambda expression?', opts: ['A class declaration', 'An anonymous function', 'A macro definition', 'A template parameter'], ans: 1 },
      { q: 'What is the purpose of the this pointer?', opts: ['Points to the base class', 'Points to the current object', 'Points to the next object', 'Points to NULL'], ans: 1 },
      { q: 'Which header provides string operations?', opts: ['<cstring>', '<string>', '<text>', '<chars>'], ans: 1 },
      { q: 'What is operator overloading?', opts: ['Creating new operators', 'Giving existing operators new meaning', 'Removing operator functionality', 'Using multiple operators'], ans: 1 },
      { q: 'How do you prevent a class from being inherited?', opts: ['Use static', 'Use final', 'Use const', 'Use private'], ans: 1 },
      { q: 'What is a smart pointer?', opts: ['A regular pointer', 'An auto-managing pointer', 'A void pointer', 'A function pointer'], ans: 1 },
      { q: 'What does STL stand for?', opts: ['Standard Type List', 'Standard Template Library', 'Simple Template Logic', 'System Tool Library'], ans: 1 },
      { q: 'Which header is used for standard I/O in C++?', opts: ['<stdio.h>', '<iostream>', '<conio.h>', '<stream>'], ans: 1 },
      { q: 'What is a reference in C++?', opts: ['A pointer', 'An alias for a variable', 'A new data type', 'A constant'], ans: 1 },
      { q: 'What is the default access level for a class?', opts: ['public', 'private', 'protected', 'internal'], ans: 1 },
      { q: 'What is the default access level for a struct?', opts: ['public', 'private', 'protected', 'internal'], ans: 0 },
      { q: 'Which keyword handles exceptions?', opts: ['catch', 'try', 'throw', 'finally'], ans: 1 },
      { q: 'What defines a namespace?', opts: ['Region for variables', 'Declarative region for identifiers', 'A class type', 'A file header'], ans: 1 },
      { q: 'How do you deallocate memory in C++?', opts: ['free()', 'remove()', 'delete', 'clear()'], ans: 2 },
      { q: 'What is a template in C++?', opts: ['Blueprint for classes/functions', 'Fixed code block', 'Macro definition', 'Data type'], ans: 0 },
      { q: 'Which cast is considered the safest?', opts: ['static_cast', 'reinterpret_cast', 'dynamic_cast', 'const_cast'], ans: 2 },
      { q: 'What is the C++11 way to represent null pointers?', opts: ['NULL', '0', 'nullptr', 'NIL'], ans: 2 },
      { q: 'Which keyword prevents modification of a member?', opts: ['static', 'mutable', 'const', 'final'], ans: 2 },
      { q: 'What is name mangling?', opts: ['Encoding names for overloading', 'Changing variable names', 'Deobfuscating code', 'Error handling'], ans: 0 },
      { q: 'Which operator is used for inheritance?', opts: ['::', '->', ':', '<-'], ans: 2 },
      { q: 'What is an rvalue reference?', opts: ['&T', 'T&&', '*T', 'const T'], ans: 1 },
      { q: 'Which keyword indicates no exceptions thrown?', opts: ['nothrow', 'noexcept', 'safe', 'final'], ans: 1 },
      { q: 'What is the base class of all C++ exceptions?', opts: ['std::exception', 'std::error', 'std::fault', 'std::base'], ans: 0 },
      { q: 'Which STL container is a double-ended queue?', opts: ['vector', 'list', 'deque', 'stack'], ans: 2 },
      { q: 'What does the mutable keyword do?', opts: ['Makes variable constant', 'Allows modifying const member', 'Makes variable static', 'Creates a reference'], ans: 1 },
      { q: 'Which keyword is used to inherit from a class?', opts: ['extends', 'implements', ':', 'using'], ans: 2 },
      { q: 'What is a constructor?', opts: ['Function to build class', 'Object initialiser', 'Both', 'None'], ans: 2 },
      { q: 'What is a friend class?', opts: ['Inherits data', 'Accesses private members', 'Same as parent', 'Static instance'], ans: 1 },
      { q: 'Which STL container is a sorted set?', opts: ['std::vector', 'std::list', 'std::set', 'std::deque'], ans: 2 },
      { q: 'What is a template class?', opts: ['Fixed class', 'Generic programming blueprint', 'Interface', 'Base class'], ans: 1 },
      { q: 'C++ is an extension of?', opts: ['Java', 'C', 'Python', 'B'], ans: 1 },
      { q: 'Which operator is used for deletion?', opts: ['free', 'remove', 'delete', 'clear'], ans: 2 },
      { q: 'What is method overriding?', opts: ['Same name, same params in child', 'Same name, diff params', 'Static binding', 'Macro replacement'], ans: 0 },
      { q: 'What is name hiding?', opts: ['Variables hidden', 'Base functions hidden by same name in derived', 'Private methods', 'Static methods'], ans: 1 },
      { q: 'A class with only pure virtual functions is?', opts: ['Inner class', 'Static class', 'Interface / Abstract class', 'Final class'], ans: 2 },
      { q: 'What is dynamic_cast used for?', opts: ['Static conversion', 'Polymorphic downcasting', 'Force constant', 'C-style cast'], ans: 1 },
      { q: 'Which keyword prevents implicit conversion?', opts: ['explicit', 'final', 'mutable', 'strict'], ans: 0 },
      { q: 'Standard error stream?', opts: ['cout', 'cin', 'cerr', 'clog'], ans: 2 },
      { q: 'What is a memory address?', opts: ['ID', 'Hexadecimal location', 'Pointer value', 'All'], ans: 3 },
      { q: 'How to declare a constant?', opts: ['const', 'final', 'static', 'auto'], ans: 0 },
      { q: 'What is RAII?', opts: ['Real Array', 'Resource Acquisition Is Initialization', 'Register All', 'Rapid Input'], ans: 1 },
      { q: 'Standard string type?', opts: ['char*', 'string', 'std::string', 'text'], ans: 2 },
      { q: 'Used for range-based for loops?', opts: ['for (x in arr)', 'for (x : arr)', 'for each', 'loop'], ans: 1 },
      { q: 'Which operator is for bitwise NOT?', opts: ['!', '~', '#', '$'], ans: 1 }
    ],
    python: [
      { q: 'How do you print in Python 3?', opts: ['echo("Hello")', 'print("Hello")', 'console.log("Hello")', 'printf("Hello")'], ans: 1 },
      { q: 'Which keyword defines a function?', opts: ['function', 'func', 'def', 'fn'], ans: 2 },
      { q: 'What is a list in Python?', opts: ['An immutable sequence', 'A mutable ordered collection', 'A key-value store', 'A fixed-size array'], ans: 1 },
      { q: 'How do you start a comment in Python?', opts: ['//', '/*', '#', '--'], ans: 2 },
      { q: 'What does len() do?', opts: ['Returns string length only', 'Returns the length of an object', 'Extends a list', 'Creates a new list'], ans: 1 },
      { q: 'Which is the correct way to create a dictionary?', opts: ['[1, 2, 3]', '{key: value}', '{"key": "value"}', '(1, 2, 3)'], ans: 2 },
      { q: 'What does range(5) return?', opts: ['[1,2,3,4,5]', 'Numbers 0 to 4', 'Numbers 1 to 5', 'A float range'], ans: 1 },
      { q: 'How do you handle exceptions in Python?', opts: ['try/catch', 'try/except', 'try/handle', 'begin/rescue'], ans: 1 },
      { q: 'What is a tuple?', opts: ['A mutable list', 'An immutable sequence', 'A dictionary', 'A set'], ans: 1 },
      { q: 'Which method adds an item to a list?', opts: ['add()', 'insert()', 'append()', 'push()'], ans: 2 },
      { q: 'What does import do?', opts: ['Exports a module', 'Includes a module', 'Installs a package', 'Links a library'], ans: 1 },
      { q: 'What is a decorator in Python?', opts: ['A comment style', 'A function that modifies functions', 'A class method', 'A loop type'], ans: 1 },
      { q: 'How do you create a virtual environment?', opts: ['pip venv', 'python -m venv myenv', 'virtualenv myenv only', 'py create env'], ans: 1 },
      { q: 'What is list comprehension?', opts: ['A sorting algorithm', 'A concise way to create lists', 'A data type', 'An import method'], ans: 1 },
      { q: 'What does self refer to?', opts: ['The module', 'The current instance', 'The parent class', 'A global variable'], ans: 1 },
      { q: 'Which operator checks identity in Python?', opts: ['==', 'is', '===', 'equals'], ans: 1 },
      { q: 'What is PEP 8?', opts: ['A Python version', 'A style guide', 'A testing framework', 'A package manager'], ans: 1 },
      { q: 'How do you read a file in Python?', opts: ['file.read()', 'open(file).read()', 'read_file()', 'File.open()'], ans: 1 },
      { q: 'What does async/await do?', opts: ['Creates threads', 'Handles asynchronous code', 'Imports modules', 'Defines classes'], ans: 1 },
      { q: 'What is a generator?', opts: ['A class constructor', 'A function that yields values', 'A loop type', 'A file handler'], ans: 1 },
      { q: 'Which data type is immutable?', opts: ['list', 'dict', 'set', 'tuple'], ans: 3 },
      { q: 'What does range(1, 10, 2) produce?', opts: ['1, 2, 3', '1, 3, 5, 7, 9', '2, 4, 6, 8', '1, 10, 2'], ans: 1 },
      { q: 'Which keyword is used for context managers?', opts: ['with', 'using', 'open', 'handle'], ans: 0 },
      { q: 'What does dict.get(key) do?', opts: ['Raises error if missing', 'Returns None if missing', 'Deletes the key', 'Returns key index'], ans: 1 },
      { q: 'What is a set in Python?', opts: ['Ordered list', 'Key-value store', 'Unordered unique elements', 'Immutable array'], ans: 2 },
      { q: 'Which method removes all items from a list?', opts: ['delete()', 'remove()', 'clear()', 'pop()'], ans: 2 },
      { q: 'What is the purpose of __init__?', opts: ['Main entry point', 'Initialize object state', 'Destroy object', 'Call parent method'], ans: 1 },
      { q: 'Which module is used for regex?', opts: ['regex', 're', 'match', 'pattern'], ans: 1 },
      { q: 'Which operator checks if item exists in sequence?', opts: ['has', 'exists', 'in', 'contains'], ans: 2 },
      { q: 'What does enumerate() do?', opts: ['Sorts a list', 'Adds counter to iterable', 'Filters a list', 'Finds max value'], ans: 1 },
      { q: 'Which keyword is used to skip to next iteration?', opts: ['break', 'pass', 'continue', 'skip'], ans: 2 },
      { q: 'What is the "Zen of Python"?', opts: ['A book', 'A collection of design principles', 'A Python version', 'A compiler'], ans: 1 },
      { q: 'How do you convert string to integer?', opts: ['str()', 'int()', 'float()', 'convert()'], ans: 1 },
      { q: 'What does the // operator do?', opts: ['Comment', 'Floor division', 'Power', 'Modulo'], ans: 1 },
      { q: 'Which keyword defines a class?', opts: ['def', 'struct', 'class', 'type'], ans: 2 },
      { q: 'What is f-string?', opts: ['Fixed string', 'Formatted string literal', 'Function string', 'Fake string'], ans: 1 },
      { q: 'Which method returns dictionary keys?', opts: ['all()', 'keys()', 'get_keys()', 'list()'], ans: 1 },
      { q: 'What is a docstring?', opts: ['A string comment', 'Documentation literal', 'File header', 'Function name'], ans: 1 },
      { q: 'Is Python compiled or interpreted?', opts: ['Compiled', 'Interpreted', 'Both', 'Neither'], ans: 1 },
      { q: 'How do you check the type of an object?', opts: ['get_type()', 'typeof()', 'type()', 'kind()'], ans: 2 },
      { q: 'What is the result of 2**3?', opts: ['6', '8', '9', '5'], ans: 1 },
      { q: 'What is a set?', opts: ['Ordered list', 'Unordered collection of unique items', 'Fixed array', 'Dictionary'], ans: 1 },
      { q: 'How to start a function?', opts: ['def', 'func', 'function', 'define'], ans: 0 },
      { q: 'Used to write to a file?', opts: ['write()', 'print()', 'save()', 'output()'], ans: 0 },
      { q: 'How to check if key in dict?', opts: ['has()', 'exists()', 'in', 'key()'], ans: 2 },
      { q: 'What is the output of bool([])?', opts: ['True', 'False', 'None', 'Error'], ans: 1 },
      { q: 'How to represent negative index?', opts: ['From start', 'From end', 'Random', 'Not possible'], ans: 1 },
      { q: 'Which module handles Math?', opts: ['math', 'pyMath', 'logic', 'algebra'], ans: 0 },
      { q: 'What is a slice?', opts: ['Part of sequence', 'A new list', 'Deletion', 'None'], ans: 0 },
      { q: 'Used for string formatting?', opts: ['%', 'format()', 'f-strings', 'All'], ans: 3 },
      { q: 'What is __name__ == "__main__"?', opts: ['Entry point check', 'Error handler', 'Constructor', 'Module name'], ans: 0 },
      { q: 'How to get current directory?', opts: ['ls', 'os.getcwd()', 'dir', 'path()'], ans: 1 },
      { q: 'What does "pass" do?', opts: ['Clears memory', 'Does nothing (placeholder)', 'Skips loop', 'Exits function'], ans: 1 },
      { q: 'Which operator is for member access?', opts: [':', '.', '->', '::'], ans: 1 },
      { q: 'How to create a generator?', opts: ['return', 'yield', 'produce', 'send'], ans: 1 },
      { q: 'What is a shallow copy?', opts: ['Copies pointer', 'Copies top level only', 'Deep recurse', 'None'], ans: 1 },
      { q: 'Used to sleep for 1 second?', opts: ['pause(1)', 'wait(1)', 'time.sleep(1)', 'sleep(1)'], ans: 2 },
      { q: 'What is sys.argv?', opts: ['System info', 'Command line arguments', 'Error logs', 'User input'], ans: 1 },
      { q: 'Python philosophy?', opts: ['Zen of Python', 'Logic of Py', 'Brave Python', 'Coding Hard'], ans: 0 }
    ]
  },

  fixedLevels: {
    c: [],
    cpp: [],
    python: []
  },

  getLevel(lang, levelNum) {
    const titles = this.levelTitles[lang];
    const category = levelNum <= 33 ? 'Beginner' : levelNum <= 66 ? 'Intermediate' : 'Pro';
    const title = titles[levelNum - 1] || `${category} ${lang.toUpperCase()} Challenge #${levelNum}`;
    
    // Check if fixed level exists
    const fixed = this.fixedLevels[lang].find(l => l.levelNumber === levelNum);
    if (fixed) return fixed;

    // Procedural generation for levels without fixed content
    const topics = {
      c: ['Logic', 'Memory', 'Syntax', 'Optimization', 'Security', 'Algorithms'],
      cpp: ['OOP', 'Templates', 'Performance', 'Concurrency', 'Design Patterns'],
      python: ['Data Science', 'Automation', 'Libraries', 'Web Logic', 'Async']
    };
    const topic = topics[lang][levelNum % topics[lang].length];
    
    // Pull questions from the bank: pick 10 unique ones seeded by level number
    const bank = this.questionBank[lang] || [];
    const isBoss = this.bossIndices.includes(levelNum);
    const count = isBoss ? 15 : 10;
    const selectedQuestions = [];
    const used = new Set();
    
    // For boss levels, allow questions from the entire era pool
    for (let i = 0; i < bank.length && selectedQuestions.length < count; i++) {
      const idx = isBoss 
        ? (levelNum + i * 17) % bank.length 
        : (levelNum * 7 + i * 13) % bank.length;
      
      if (!used.has(idx)) {
        used.add(idx);
        selectedQuestions.push(bank[idx]);
      }
    }

    // Timeline Era Logic
    const eras = [
        { name: "The Age of Reason", figure: "Isaac Newton", start: 1, end: 33, theme: "temple" },
        { name: "The Atomic Revolution", figure: "Albert Einstein", start: 34, end: 66, theme: "cyber" },
        { name: "The Silicon Frontier", figure: "Alan Turing", start: 67, end: 100, theme: "modern" }
    ];
    const currentEra = eras.find(e => levelNum >= e.start && levelNum <= e.end) || eras[0];

    // Final Puzzle for Bosses
    const finalPuzzle = isBoss ? {
      q: "STABILITY CRITICAL: Solve this logic fragment to unlock the portal!",
      code: lang === 'c' ? "int x = 5; x = x << 1; // x = ?" : lang === 'cpp' ? "std::vector<int> v = {1,2}; v.pop_back(); // v.size() = ?" : "x = [i**2 for i in range(3)] # x[2] = ?",
      opts: lang === 'c' ? ['5', '10', '2', '25'] : lang === 'cpp' ? ['2', '1', '0', '3'] : ['1', '4', '9', '0'],
      ans: lang === 'c' ? 1 : lang === 'cpp' ? 1 : 1,
      timer: 30
    } : null;

    return {
      levelNumber: levelNum,
      title: isBoss ? `BOSS: ${currentEra.figure}'s Trial` : title,
      isBoss,
      description: isBoss 
        ? `Defeat the ${currentEra.name} guardian to unlock the next frontier!`
        : `Advance your ${lang.toUpperCase()} skills in ${currentEra.name}. Master concepts with ${currentEra.figure}.`,
      era: currentEra.name,
      historicalFigure: currentEra.figure,
      theme: currentEra.theme,
      tutorial: isBoss 
        ? `<h3>CHAPTER FINALE: ${currentEra.figure}</h3><p>The timeline is fracturing! Prove your mastery of <strong>${currentEra.name}</strong> to stabilize your journey and unlock the next map.</p><div class="code-block" style="border-color:var(--neon-pink)"><span class="comment">// WARNING: CRITICAL INSTABILITY</span>\n<span class="keyword">bool</span> is_boss_defeated = <span class="keyword">false</span>;</div>`
        : `<h3>Quest: ${title}</h3><p>You have traveled to <strong>${currentEra.name}</strong>. Learn the secrets of ${topic} alongside <strong>${currentEra.figure}</strong>.</p><div class="code-block"><span class="comment">// Temporal Code Fragment</span>\n<span class="keyword">int</span> timeline_stability = <span class="number">100</span>;</div>`,
      quiz: selectedQuestions.length > 0 ? selectedQuestions : [
        { q: `What is the main focus of this temporal mission?`, opts: [topic, 'Something else', 'None', 'Basic syntax'], ans: 0 },
        { q: `Who is your guide in ${currentEra.name}?`, opts: [currentEra.figure, 'Someone else', 'A robot', 'Nobody'], ans: 0 }
      ],
      finalPuzzle
    };
  },

  badges: [
    { id: 'first_step', name: 'First Step', icon: '🥇', desc: 'Complete your first level' },
    { id: 'streak_3', name: '3-Day Streak', icon: '🔥', desc: 'Maintain a 3-day learning streak' },
    { id: 'streak_7', name: 'Week Warrior', icon: '⚔️', desc: 'Maintain a 7-day learning streak' },
    { id: 'speed_demon', name: 'Speed Demon', icon: '⚡', desc: 'Score 100% on a speed challenge' },
    { id: 'bug_hunter', name: 'Bug Hunter', icon: '🐛', desc: 'Fix 5 code bugs correctly' },
    { id: 'puzzle_master', name: 'Puzzle Master', icon: '🧩', desc: 'Complete 5 puzzle challenges' },
    { id: 'polyglot', name: 'Polyglot', icon: '🌍', desc: 'Complete a level in all 3 languages' },
    { id: 'xp_100', name: 'XP Hunter', icon: '⭐', desc: 'Reach 100 XP' },
    { id: 'xp_500', name: 'XP Master', icon: '🌟', desc: 'Reach 500 XP' },
    { id: 'xp_1000', name: 'XP Legend', icon: '💫', desc: 'Reach 1000 XP' },
    { id: 'perfectionist', name: 'Perfectionist', icon: '💯', desc: 'Score 100% on 3 quizzes' },
    { id: 'night_owl', name: 'Night Owl', icon: '🦉', desc: 'Complete a level after midnight' },
    { id: 'power_master', name: 'Power Master', icon: '👑', desc: 'Use 5 power-ups in a single session' },
  ],

  powerUps: {
    timeFreeze: { name: 'Time Freeze', icon: '⏳', desc: 'Pauses the clock for 15s or until answer.', color: '#00d4ff' },
    hintVision: { name: 'Hint Vision', icon: '🔎', desc: 'Highlights the correct answer briefly.', color: '#ffb14f' },
    doubleXp: { name: 'Double XP', icon: '💎', desc: 'Doubles the XP earned for the next level.', color: '#b14fff' }
  }
};

// Populate fixedLevels with enriched "Brief Notes" content (Basic to Intermediate)
LearnovaData.fixedLevels.c = [
    { 
      levelNumber: 1, 
      title: 'C Fundamentals', 
      description: 'The foundation of C programming.', 
      tutorial: `
        <div class="notes-container">
          <h3>The Anatomy of C</h3>
          <ul>
            <li><strong>Entry Point:</strong> Every C program must have a <code>main()</code> function.</li>
            <li><strong>Header Files:</strong> <code>#include &lt;stdio.h&gt;</code> is needed for input/output.</li>
            <li><strong>Terminator:</strong> Statements must end with a semicolon (<code>;</code>).</li>
          </ul>
          <div class="code-block">
            <span class="keyword">#include</span> &lt;stdio.h&gt;<br>
            <span class="keyword">int</span> main() {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;printf(<span class="string">"Hello Learnova!"</span>);<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> <span class="number">0</span>;<br>
            }
          </div>
        </div>`, 
      quiz: [
        { q: 'Which header file is required for printf()?', opts: ['<math.h>', '<stdio.h>', '<stdlib.h>', '<string.h>'], ans: 1 },
        { q: 'What character is used to terminate a statement in C?', opts: [':', '.', ';', ','], ans: 2 },
        { q: 'What is the standard entry point function name?', opts: ['start()', 'begin()', 'main()', 'init()'], ans: 2 },
        { q: 'What is the correct file extension for a C source file?', opts: ['.c', '.cpp', '.obj', '.h'], ans: 0 },
        { q: 'Who created the C programming language?', opts: ['James Gosling', 'Dennis Ritchie', 'Bjarne Stroustrup', 'Guido van Rossum'], ans: 1 },
        { q: 'Which function is the main entry point of C?', opts: ['start()', 'main()', 'begin()', 'execute()'], ans: 1 },
        { q: 'What does the #include directive do?', opts: ['Starts a loop', 'Includes a header file', 'Defines a variable', 'Prints to screen'], ans: 1 },
        { q: 'What is the purpose of stdio.h?', opts: ['Input/Output', 'Math functions', 'String handling', 'Time functions'], ans: 0 },
        { q: 'Which symbol is used for ending statements?', opts: [':', ';', '.', ','], ans: 1 },
        { q: 'Is C an interpreted or compiled language?', opts: ['Interpreted', 'Compiled', 'Both', 'Neither'], ans: 1 }
      ]
    },
    {
      levelNumber: 2,
      title: 'Variables & Memory',
      description: 'Storing data in memory.',
      tutorial: `
        <div class="notes-container">
          <h3>Data Types</h3>
          <ul>
            <li><code>int</code>: Whole numbers (typically 4 bytes).</li>
            <li><code>char</code>: Single characters (1 byte).</li>
            <li><code>float</code>: Decimal numbers.</li>
          </ul>
          <p><strong>Declaration:</strong> <code>type name = value;</code></p>
          <div class="code-block">
            <span class="keyword">int</span> score = <span class="number">100</span>;<br>
            <span class="keyword">char</span> grade = <span class="string">'A'</span>;
          </div>
        </div>`,
      quiz: [
        { q: 'How many bytes does a char typically occupy?', opts: ['1', '2', '4', '8'], ans: 0 },
        { q: 'Which data type would you use for the value 3.14?', opts: ['int', 'char', 'float', 'long'], ans: 2 },
        { q: 'What is the keyword for an integer type?', opts: ['integer', 'num', 'int', 'whole'], ans: 2 },
        { q: 'Which data type is best for large decimal numbers?', opts: ['float', 'double', 'char', 'int'], ans: 1 },
        { q: 'How do you declare a character variable names "ch"?', opts: ['character ch;', 'char ch;', 'string ch;', 'ch char;'], ans: 1 },
        { q: 'Can you store "Hello" in a single char variable?', opts: ['Yes', 'No', 'Only in C99', 'Only in main'], ans: 1 },
        { q: 'Which format specifier is used for an integer?', opts: ['%f', '%c', '%d', '%s'], ans: 2 },
        { q: 'A variable declared inside a function is called?', opts: ['Global', 'External', 'Local', 'Static'], ans: 2 },
        { q: 'What is the size of a double (typically)?', opts: ['2 bytes', '4 bytes', '8 bytes', '16 bytes'], ans: 2 },
        { q: 'What is the format specifier for a character?', opts: ['%d', '%f', '%c', '%s'], ans: 2 }
      ]
    },
    {
      levelNumber: 3,
      title: 'Conditionals (Logic)',
      description: 'Making decisions in code.',
      tutorial: `
        <div class="notes-container">
          <h3>If-Else Statements</h3>
          <p>Use <code>if</code> to execute code only if a condition is true.</p>
          <ul>
            <li><strong>Relational Ops:</strong> <code>==</code> (equal), <code>!=</code> (not equal), <code>&gt;</code>, <code>&lt;</code></li>
          </ul>
          <div class="code-block">
            <span class="keyword">if</span> (score &gt;= <span class="number">50</span>) {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;printf(<span class="string">"Pass"</span>);<br>
            } <span class="keyword">else</span> {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;printf(<span class="string">"Fail"</span>);<br>
            }
          </div>
        </div>`,
      quiz: [
        { q: 'Which operator is used to check for equality?', opts: ['=', '==', '!=', '==='], ans: 1 },
        { q: 'What happens if the condition in an "if" statement is false and there is no "else"?', opts: ['Error', 'Program stops', 'Code inside is skipped', 'Infinite loop'], ans: 2 },
        { q: 'Which operator checks if two values are NOT equal?', opts: ['!', '!=', '~=', '<>'], ans: 1 },
        { q: 'What keyword follows an "if" block to provide an alternative?', opts: ['then', 'otherwise', 'else', 'case'], ans: 2 },
        { q: 'What symbol is the "Logical NOT" in C?', opts: ['#', '!', '~', '$'], ans: 1 },
        { q: 'Which operator is used for Logical AND?', opts: ['&', '&&', '|', '||'], ans: 1 },
        { q: 'Which operator is used for Logical OR?', opts: ['|', '||', '&', '&&'], ans: 1 },
        { q: 'Relational operators return which values in C?', opts: ['True/False', '0 or 1', 'String', 'Pointer'], ans: 1 },
        { q: 'Can an "if" condition use a variable directly?', opts: ['Yes', 'No', 'Only if 0', 'Only if char'], ans: 0 },
        { q: 'A value of 0 in a condition means?', opts: ['True', 'False', 'Success', 'Pending'], ans: 1 }
      ]
    },
    {
      levelNumber: 4,
      title: 'Intermediate: Functions',
      description: 'Reusable blocks of code.',
      tutorial: `
        <div class="notes-container">
          <h3>Structure of a Function</h3>
          <p>Functions help organize code. They have a <strong>return type</strong>, a <strong>name</strong>, and <strong>parameters</strong>.</p>
          <div class="code-block">
            <span class="keyword">int</span> addNumbers(<span class="keyword">int</span> a, <span class="keyword">int</span> b) {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> a + b;<br>
            }
          </div>
          <p><code>void</code> is used if a function returns nothing.</p>
        </div>`,
      quiz: [
        { q: 'What keyword is used for a function that does not return a value?', opts: ['null', 'empty', 'void', 'none'], ans: 2 },
        { q: 'Where are function parameters defined?', opts: ['In curly braces', 'In parentheses', 'Above main', 'In square brackets'], ans: 1 },
        { q: 'Which keyword sends a value back to the caller?', opts: ['give', 'result', 'return', 'exit'], ans: 2 },
        { q: 'A function declaration before its use is called a?', opts: ['Call', 'Definition', 'Prototype', 'Header'], ans: 2 },
        { q: 'What is the default return type if not specified (in older C)?', opts: ['void', 'char', 'int', 'float'], ans: 2 },
        { q: 'Can a function call itself?', opts: ['Yes (Recursion)', 'No', 'Only main', 'Only once'], ans: 0 },
        { q: 'Variables declared inside a function are known as?', opts: ['Global', 'Static', 'Local', 'Extern'], ans: 2 },
        { q: 'Total number of values a function can return directly?', opts: ['Multiple', 'Two', 'One', 'Unlimited'], ans: 2 },
        { q: 'A function that returns no value has what return type?', opts: ['int', 'void', 'float', 'char'], ans: 1 },
        { q: 'Parameters passed to a function are also called?', opts: ['Variables', 'Pointers', 'Arguments', 'Values'], ans: 2 }
      ]
    },
    {
      levelNumber: 5,
      title: 'Intermediate: Loops',
      description: 'Repeating code efficiently.',
      tutorial: `
        <div class="notes-container">
          <h3>The For Loop</h3>
          <p>Loops allow you to run the same code multiple times.</p>
          <ul>
            <li><strong>Initialization:</strong> Set a starting value.</li>
            <li><strong>Condition:</strong> Loop runs while this is true.</li>
            <li><strong>Increment:</strong> Update the counter each time.</li>
          </ul>
          <div class="code-block">
            <span class="keyword">for</span> (<span class="keyword">int</span> i = <span class="number">0</span>; i &lt; <span class="number">5</span>; i++) {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;printf(<span class="string">"Looping..."</span>);<br>
            }
          </div>
        </div>`,
      quiz: [
        { q: 'Which part of a for loop updates the counter?', opts: ['Initialization', 'Condition', 'Increment', 'Body'], ans: 2 },
        { q: 'If the condition is "i < 10" and "i" starts at 0, how many times will it run?', opts: ['9', '10', '11', 'Forever'], ans: 1 },
        { q: 'Which loop is exit-controlled?', opts: ['for', 'while', 'do-while', 'foreach'], ans: 2 },
        { q: 'Keyword to exit a loop immediately?', opts: ['stop', 'exit', 'break', 'quit'], ans: 2 },
        { q: 'Keyword to skip the current iteration?', opts: ['skip', 'jump', 'continue', 'pass'], ans: 2 },
        { q: 'Which symbol separates parts of a "for" loop?', opts: [',', '.', ';', ':'], ans: 2 },
        { q: 'A while loop executes ONLY if the condition is:', opts: ['False', 'Zero', 'True', 'Null'], ans: 2 },
        { q: 'Infinite loops run _______?', opts: ['100 times', 'Until error', 'Forever', 'Once'], ans: 2 },
        { q: 'The third part of a for loop header is?', opts: ['Initialization', 'Test', 'Update', 'Action'], ans: 2 },
        { q: 'Can you use a variable declared in a for loop outside of it?', opts: ['Yes', 'No', 'Only index', 'Only main'], ans: 1 }
      ]
    },
    {
      levelNumber: 6,
      title: 'Intermediate: Pointers',
      description: 'Direct memory access.',
      tutorial: `
        <div class="notes-container">
          <h3>Memory Addresses</h3>
          <p>A <strong>pointer</strong> is a variable that stores the memory address of another variable.</p>
          <ul>
            <li><code>&amp;</code>: Address-of operator.</li>
            <li><code>*</code>: Dereference operator (access value at address).</li>
          </ul>
          <div class="code-block">
            <span class="keyword">int</span> age = <span class="number">20</span>;<br>
            <span class="keyword">int</span> *ptr = &amp;age;
          </div>
        </div>`,
      quiz: [
        { q: 'What does a pointer store?', opts: ['A number', 'A character', 'A memory address', 'A function'], ans: 2 },
        { q: 'Which operator is used to get the address of a variable?', opts: ['*', '&', '$', '@'], ans: 1 },
        { q: 'Which operator is used to access the value at an address?', opts: ['&', '*', '->', '.'], ans: 1 },
        { q: 'A pointer that points to nothing is a?', opts: ['Zero pointer', 'Void pointer', 'Null pointer', 'Bad pointer'], ans: 2 },
        { q: 'How to declare a pointer to an integer named "p"?', opts: ['int p;', 'int &p;', 'int *p;', 'pointer p;'], ans: 2 },
        { q: 'Size of a pointer on a 32-bit system is?', opts: ['1 byte', '2 bytes', '4 bytes', '8 bytes'], ans: 2 },
        { q: 'Incrementing a pointer moves it to?', opts: ['Next bit', 'Next byte', 'Next memory location of its type', 'Random'], ans: 2 },
        { q: 'Operator used to access struct member via pointer?', opts: ['.', '->', '::', '*'], ans: 1 },
        { q: 'Can a pointer point to a function?', opts: ['Yes', 'No', 'Only main', 'Only printf'], ans: 0 },
        { q: 'Accessing invalid memory via pointer causes?', opts: ['Logic error', 'Segmentation fault', 'Stack empty', 'Safe exit'], ans: 1 }
      ]
    }
];

LearnovaData.fixedLevels.cpp = [
    {
      levelNumber: 1,
      title: 'C++ Basics',
      description: 'Evolution of C.',
      tutorial: `
        <div class="notes-container">
          <h3>Streams & Namespaces</h3>
          <p>C++ uses <code>iostream</code> for I/O and the <code>std</code> namespace.</p>
          <ul>
            <li><code>std::cout</code>: Console output.</li>
            <li><code>std::cin</code>: Console input.</li>
            <li><code>&lt;&lt;</code>: Insertion operator.</li>
          </ul>
          <div class="code-block">
            <span class="keyword">#include</span> &lt;iostream&gt;<br>
            <span class="keyword">int</span> main() {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;std::cout &lt;&lt; <span class="string">"Hello C++!"</span> &lt;&lt; std::endl;<br>
            }
          </div>
        </div>`,
      quiz: [
        { q: 'Which stream is used for output in C++?', opts: ['cin', 'cout', 'printf', 'error'], ans: 1 },
        { q: 'What does "std" represent in C++?', opts: ['Studio', 'Standard', 'Static', 'Standalone'], ans: 1 },
        { q: 'Which header file is required for iostream?', opts: ['<stdio.h>', '<iostream>', '<conio.h>', '<stdlib.h>'], ans: 1 },
        { q: 'Which operator is the insertion operator?', opts: ['>>', '<<', '&&', '||'], ans: 1 },
        { q: 'Which operator is the extraction operator?', opts: ['<<', '>>', '>', '<'], ans: 1 },
        { q: 'C++ was developed by?', opts: ['Dennis Ritchie', 'Bjarne Stroustrup', 'James Gosling', 'Guido van Rossum'], ans: 1 },
        { q: 'Standard character output stream?', opts: ['cin', 'cerr', 'clog', 'cout'], ans: 3 },
        { q: 'Which manipulator adds a newline and flushes the buffer?', opts: ['\n', 'endl', 'flush', 'setw'], ans: 1 },
        { q: 'Is C++ a superset of C?', opts: ['Yes', 'No', 'Partially', 'Only C#'], ans: 0 },
        { q: 'Which keyword adds a namespace to the current scope?', opts: ['import', 'using', 'include', 'namespace'], ans: 1 }
      ]
    },
    {
      levelNumber: 2,
      title: 'Intermediate: OOP',
      description: 'Objects and Classes.',
      tutorial: `
        <div class="notes-container">
          <h3>Classes & Objects</h3>
          <p>C++ is Object-Oriented. A <strong>Class</strong> is a blueprint, and an <strong>Object</strong> is an instance.</p>
          <ul>
            <li><strong>Public:</strong> Members accessible from outside.</li>
            <li><strong>Private:</strong> Members hidden from outside.</li>
          </ul>
          <div class="code-block">
            <span class="keyword">class</span> Player {<br>
            <span class="keyword">public:</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">int</span> score;<br>
            };
          </div>
        </div>`,
      quiz: [
        { q: 'What is an instance of a class called?', opts: ['Function', 'Method', 'Object', 'Variable'], ans: 2 },
        { q: 'Which access specifier makes members accessible globally?', opts: ['private', 'protected', 'public', 'static'], ans: 2 },
        { q: 'What is the blueprint for an object?', opts: ['Function', 'Variable', 'Class', 'Pointer'], ans: 2 },
        { q: 'Which operator access class members via object?', opts: ['::', '->', '.', '*'], ans: 2 },
        { q: 'Default access level for class members?', opts: ['public', 'private', 'protected', 'static'], ans: 1 },
        { q: 'Combining data and methods into a unit is?', opts: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], ans: 2 },
        { q: 'Object creation is also known as?', opts: ['Initialization', 'Instantiation', 'Declaration', 'Definition'], ans: 1 },
        { q: 'Which specifier allows access in derived classes?', opts: ['private', 'protected', 'public', 'friend'], ans: 1 },
        { q: 'A function defined inside a class is a?', opts: ['Global function', 'Member function/Method', 'Static function', 'Friend'], ans: 1 },
        { q: 'What keyword defines a class?', opts: ['def', 'struct', 'class', 'object'], ans: 2 }
      ]
    },
    {
      levelNumber: 3,
      title: 'Intermediate: Constructors',
      description: 'Initializing objects.',
      tutorial: `
        <div class="notes-container">
          <h3>Constructors</h3>
          <p>A <strong>Constructor</strong> is a special method that is called when an object is created. It has the same name as the class.</p>
          <div class="code-block">
            <span class="keyword">class</span> Car {<br>
            <span class="keyword">public:</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;Car() { <span class="comment">// Constructor</span> }<br>
            };
          </div>
        </div>`,
      quiz: [
        { q: 'When is a constructor called?', opts: ['When a function ends', 'When an object is created', 'When an error occurs', 'Manual call'], ans: 1 },
        { q: 'What name does a constructor have?', opts: ['init', 'create', 'Same as class', 'main'], ans: 2 },
        { q: 'Does a constructor have a return type?', opts: ['int', 'void', 'No return type', 'float'], ans: 2 },
        { q: 'Can a class have multiple constructors?', opts: ['Yes (Overloading)', 'No', 'Only two', 'Only if static'], ans: 0 },
        { q: 'A constructor with no arguments is a?', opts: ['Copy constructor', 'Default constructor', 'Parameterized constructor', 'Static constructor'], ans: 1 },
        { q: 'Which keyword can explicitly call a base constructor?', opts: ['this', 'super', 'base', 'Initialization list'], ans: 3 },
        { q: 'Can a constructor be private?', opts: ['Yes', 'No', 'Only in Java', 'Only in C'], ans: 0 },
        { q: 'What is a destructor used for?', opts: ['Initializing', 'Allocating', 'Cleaning up/Deallocating', 'Printing'], ans: 2 },
        { q: 'Symbol prefixing a destructor name?', opts: ['#', '&', '~', '!'], ans: 2 },
        { q: 'A constructor with one parameter of its own type is a?', opts: ['Move constructor', 'Copy constructor', 'Deep constructor', 'Clone'], ans: 1 }
      ]
    }
];

LearnovaData.fixedLevels.python = [
    {
      levelNumber: 1,
      title: 'Python Essentials',
      description: 'Clean and readable code.',
      tutorial: `
        <div class="notes-container">
          <h3>Syntax & Indentation</h3>
          <p>Python uses <strong>indentation</strong> (whitespace) to define blocks of code, not curly braces.</p>
          <ul>
            <li><strong>Printing:</strong> Use <code>print()</code>.</li>
            <li><strong>Comments:</strong> Line starts with <code>#</code>.</li>
          </ul>
          <div class="code-block">
            <span class="comment"># This is a comment</span><br>
            <span class="keyword">if</span> True:<br>
            &nbsp;&nbsp;&nbsp;&nbsp;print(<span class="string">"Indented block"</span>)
          </div>
        </div>`,
      quiz: [
        { q: 'How do you define a block of code in Python?', opts: ['Curly braces', 'Indentation', 'Semicolons', 'Parentheses'], ans: 1 },
        { q: 'Which symbol is used for single-line comments?', opts: ['//', '/*', '#', '--'], ans: 2 },
        { q: 'What keyword defines a function?', opts: ['function', 'def', 'func', 'define'], ans: 1 },
        { q: 'Correct way to print "Hello"?', opts: ['echo "Hello"', 'print("Hello")', 'printf("Hello")', 'system.out.print'], ans: 1 },
        { q: 'Is Python case-sensitive?', opts: ['Yes', 'No', 'Optional', 'Depends on IDE'], ans: 0 },
        { q: 'Who created Python?', opts: ['Dennis Ritchie', 'Guido van Rossum', 'Bjarne Stroustrup', 'James Gosling'], ans: 1 },
        { q: 'Extension for Python files?', opts: ['.py', '.python', '.txt', '.exe'], ans: 0 },
        { q: 'Purpose of "if __name__ == "__main__":"?', opts: ['Error handling', 'Checks if script run directly', 'Defines a class', 'Imports math'], ans: 1 },
        { q: 'Whitespace at start of line is called?', opts: ['Spacing', 'Indentation', 'Padding', 'Formatting'], ans: 1 },
        { q: 'Boolean value for true?', opts: ['true', 'True', '1', 'YES'], ans: 1 }
      ]
    },
    {
      levelNumber: 2,
      title: 'Dynamic Data',
      description: 'Lists and Variables.',
      tutorial: `
        <div class="notes-container">
          <h3>Python Lists</h3>
          <p>Lists are ordered collections that can hold different data types.</p>
          <ul>
            <li><code>append()</code>: Add item to end.</li>
            <li><code>len()</code>: Get list size.</li>
          </ul>
          <div class="code-block">
            fruits = [<span class="string">"apple"</span>, <span class="string">"banana"</span>]<br>
            fruits.append(<span class="string">"cherry"</span>)
          </div>
        </div>`,
      quiz: [
        { q: 'Which method adds an item to the end of a list?', opts: ['push()', 'add()', 'append()', 'insert()'], ans: 2 },
        { q: 'Can a Python list contain multiple data types?', opts: ['Yes', 'No', 'Only if declared', 'Never'], ans: 0 },
        { q: 'Which function gets the length of a list?', opts: ['size()', 'length()', 'len()', 'count()'], ans: 2 },
        { q: 'Correct syntax for a list?', opts: ['(1, 2)', '{1, 2}', '[1, 2]', '<1, 2>'], ans: 2 },
        { q: 'Accessing the first item in list "L"?', opts: ['L(0)', 'L{0}', 'L[1]', 'L[0]'], ans: 3 },
        { q: 'Negative index -1 refers to?', opts: ['First item', 'Second item', 'Last item', 'Error'], ans: 2 },
        { q: 'Removing an item by value?', opts: ['delete()', 'remove()', 'pop()', 'clear()'], ans: 1 },
        { q: 'Reversing a list?', opts: ['reverse(L)', 'L.reverse()', 'L.flip()', 'L.back()'], ans: 1 },
        { q: 'Sorting a list in-place?', opts: ['sort(L)', 'L.sort()', 'L.order()', 'L.arrange()'], ans: 1 },
        { q: 'Lists are __________ sequences.', opts: ['Immutable', 'Mutable', 'Fixed', 'Static'], ans: 1 }
      ]
    },
    {
      levelNumber: 3,
      title: 'Intermediate: Dicts',
      description: 'Key-Value pairs.',
      tutorial: `
        <div class="notes-container">
          <h3>Dictionaries</h3>
          <p>A <strong>dictionary</strong> stores data in key-value pairs, similar to a real-world dictionary.</p>
          <div class="code-block">
            user = {<span class="string">"name"</span>: <span class="string">"Alex"</span>, <span class="string">"level"</span>: <span class="number">10</span>}
          </div>
          <p>Access values using keys: <code>user["name"]</code></p>
        </div>`,
      quiz: [
        { q: 'What is the structure of a dictionary entry?', opts: ['Index:Value', 'Key:Value', 'Name:Value', 'ID:Value'], ans: 1 },
        { q: 'Which brackets define a dictionary?', opts: ['()', '[]', '{}', '<>'], ans: 2 }
      ]
    }
];

window.LearnovaData = LearnovaData;

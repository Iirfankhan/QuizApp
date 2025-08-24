// Quiz Data - JSON structure with all questions
const quizData = {
    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Tech Modern Language",
                "Home Tool Markup Language",
                "Hyperlink and Text Markup Language"
            ],
            correct: 0
        },
        {
            question: "Which HTML element is used for the largest heading?",
            options: ["&lt;h6&gt;", "&lt;heading&gt;", "&lt;h1&gt;", "&lt;header&gt;"],
            correct: 2
        },
        {
            question: "What is the correct HTML element for inserting a line break?",
            options: ["&lt;break&gt;", "&lt;lb&gt;", "&lt;br&gt;", "&lt;newline&gt;"],
            correct: 2
        },
        {
            question: "Which attribute specifies the URL of the page the link goes to?",
            options: ["link", "src", "href", "url"],
            correct: 2
        },
        {
            question: "What is the correct HTML for creating a hyperlink?",
            options: [
                "&lt;a url='http://www.example.com'&gt;Example&lt;/a&gt;",
                "&lt;a href='http://www.example.com'&gt;Example&lt;/a&gt;",
                "&lt;a&gt;http://www.example.com&lt;/a&gt;",
                "&lt;a name='http://www.example.com'&gt;Example&lt;/a&gt;"
            ],
            correct: 1
        },
        {
            question: "Which character is used to indicate an end tag?",
            options: ["^", "/", "\\", "*"],
            correct: 1
        },
        {
            question: "What is the correct HTML for making a checkbox?",
            options: [
                "&lt;input type='check'&gt;",
                "&lt;input type='checkbox'&gt;",
                "&lt;check&gt;",
                "&lt;checkbox&gt;"
            ],
            correct: 1
        },
        {
            question: "Which HTML element defines the title of a document?",
            options: ["&lt;meta&gt;", "&lt;title&gt;", "&lt;head&gt;", "&lt;header&gt;"],
            correct: 1
        },
        {
            question: "What is the correct HTML for inserting an image?",
            options: [
                "&lt;img alt='MyImage'&gt;MyImage.gif&lt;/img&gt;",
                "&lt;img src='MyImage.gif' alt='MyImage'&gt;",
                "&lt;image src='MyImage.gif' alt='MyImage'&gt;",
                "&lt;img href='MyImage.gif' alt='MyImage'&gt;"
            ],
            correct: 1
        },
        {
            question: "Which HTML element is used to specify a footer for a document or section?",
            options: ["&lt;footer&gt;", "&lt;bottom&gt;", "&lt;section&gt;", "&lt;div&gt;"],
            correct: 0
        }
    ],
    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            correct: 1
        },
        {
            question: "Where in an HTML document is the correct place to refer to an external style sheet?",
            options: [
                "In the &lt;body&gt; section",
                "At the end of the document",
                "In the &lt;head&gt; section",
                "At the top of the document"
            ],
            correct: 2
        },
        {
            question: "Which HTML tag is used to define an internal style sheet?",
            options: ["&lt;style&gt;", "&lt;css&gt;", "&lt;script&gt;", "&lt;link&gt;"],
            correct: 0
        },
        {
            question: "Which is the correct CSS syntax?",
            options: [
                "body {color: black;}",
                "{body;color:black;}",
                "body:color=black;",
                "{body:color=black;}"
            ],
            correct: 0
        },
        {
            question: "How do you insert a comment in a CSS file?",
            options: [
                "// this is a comment",
                "/* this is a comment */",
                "' this is a comment",
                "// this is a comment //"
            ],
            correct: 1
        },
        {
            question: "Which property is used to change the background color?",
            options: ["color", "bgcolor", "background-color", "bg-color"],
            correct: 2
        },
        {
            question: "Which CSS property is used to change the text color of an element?",
            options: ["fgcolor", "color", "text-color", "font-color"],
            correct: 1
        },
        {
            question: "Which CSS property controls the text size?",
            options: ["font-style", "text-size", "font-size", "text-style"],
            correct: 2
        },
        {
            question: "What is the correct CSS syntax for making all the &lt;p&gt; elements bold?",
            options: [
                "p {text-size:bold;}",
                "p {font-weight:bold;}",
                "&lt;p style='font-size:bold;'&gt;",
                "p {text-style:bold;}"
            ],
            correct: 1
        },
        {
            question: "How do you make each word in a text start with a capital letter?",
            options: [
                "text-transform:capitalize",
                "text-style:capitalize",
                "transform:capitalize",
                "text-decoration:capitalize"
            ],
            correct: 0
        }
    ],
    javascript: [
        {
            question: "Inside which HTML element do we put the JavaScript?",
            options: ["&lt;scripting&gt;", "&lt;script&gt;", "&lt;js&gt;", "&lt;javascript&gt;"],
            correct: 1
        },
        {
            question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
            options: [
                "&lt;script href='xxx.js'&gt;",
                "&lt;script name='xxx.js'&gt;",
                "&lt;script src='xxx.js'&gt;",
                "&lt;script file='xxx.js'&gt;"
            ],
            correct: 2
        },
        {
            question: "How do you write 'Hello World' in an alert box?",
            options: [
                "msg('Hello World');",
                "alert('Hello World');",
                "msgBox('Hello World');",
                "alertBox('Hello World');"
            ],
            correct: 1
        },
        {
            question: "How do you create a function in JavaScript?",
            options: [
                "function myFunction()",
                "function = myFunction()",
                "function:myFunction()",
                "create myFunction()"
            ],
            correct: 0
        },
        {
            question: "How do you call a function named 'myFunction'?",
            options: [
                "call function myFunction()",
                "call myFunction()",
                "myFunction()",
                "execute myFunction()"
            ],
            correct: 2
        },
        {
            question: "How to write an IF statement in JavaScript?",
            options: [
                "if i == 5 then",
                "if (i == 5)",
                "if i = 5 then",
                "if i = 5"
            ],
            correct: 1
        },
        {
            question: "How does a WHILE loop start?",
            options: [
                "while (i &lt;= 10; i++)",
                "while i = 1 to 10",
                "while (i &lt;= 10)",
                "while i &lt;= 10"
            ],
            correct: 2
        },
        {
            question: "How can you add a comment in JavaScript?",
            options: [
                "'This is a comment",
                "//This is a comment",
                "&lt;!--This is a comment--&gt;",
                "/*This is a comment*/"
            ],
            correct: 1
        },
        {
            question: "What is the correct way to write a JavaScript array?",
            options: [
                "var colors = 'red', 'green', 'blue'",
                "var colors = (1:'red', 2:'green', 3:'blue')",
                "var colors = ['red', 'green', 'blue']",
                "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
            ],
            correct: 2
        },
        {
            question: "Which event occurs when the user clicks on an HTML element?",
            options: ["onchange", "onclick", "onmouseclick", "onmouseover"],
            correct: 1
        }
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}

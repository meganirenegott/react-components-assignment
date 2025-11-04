Components Practice
Create a new React project in VSCode 
Refer to the documentation guides for guidance
Open your local React project in VS Code and ensure your development server (npm run dev) is running.


Create a PersonCard Component.
Create a new folder src/components.
Inside, create a PersonCard.jsx file.
Write a functional component PersonCard that accepts name, age, and occupation as props.
It should display this information in a structured way (e.g., <h2>{name}</h2> <p>Age: {age}</p> <p>Occupation: {occupation}</p>).
Remember to export default PersonCard;


Use PersonCard in App.jsx.
Import PersonCard into App.jsx.
Render at least three PersonCard components, each with different data passed via props.
Example: <PersonCard name=Alice Wonderland age={25} occupation=Explorer />


Create a Button Component (with a function prop).
Create src/components/Button.jsx.
Define a Button component that accepts text and an onClick function as props.
It should render a <button> element with the text prop as its content, and the onClick prop assigned to its onClick event handler.
Example: <button onClick={onClick}>{text}</button>


Use Your Button Component.
In App.jsx, import your Button component.
In App.jsx, above the return, add this function:



function handleClick() { 
  console.log(Button clicked!); 
}

Render your Button component, passing a text string and your handleClick function as props.
Open your browser's console and click the button to test that it works.
Render it again, passing in different text
Test the second button


Create another component of your choice
Render it in App.jsx more than once


Push your code to GitHub
Turn in the link to your repo in Canvas

import React, { Component } from "react";
class MyComponentDidUpdate extends Component {
  constructor() {
    super();
    this.state = { counter: 0 };
  }

  increment = () => {
    this.setState((prevState) => ({ counter: prevState.counter + 1 }));
  };

  componentDidUpdate(prevProps, prevState) {
    // console.log(prevState, prevProps);
    // Runs after every re-render, but only if the state or props have changed.
    document.title = `Counter: ${this.state.counter}`;

    // Important: Always wrap logic in a condition to avoid infinite loops:

    // if (prevState.counter !== this.state.counter) {
    // Safe — only runs when counter actually changed
    //   console.log("Counter changed!");
    // }

    // This would cause an infinite loop - DO NOT USE:
    // this.setState({ counter: this.state.counter + 1 });

    const topicElement = document.getElementById("topic");

    if (topicElement) {
      const currentText = topicElement.innerHTML;
      const newText =
        currentText === "Topic just changed using life cycle"
          ? "Hi class"
          : "Topic just changed using life cycle";
      topicElement.innerHTML = newText;
    }
  }

  render() {
    return (
      <div className="component-wrapper">
        <div className="component-card">
          <h2 id="topic" className="component-title">
            ComponentDidUpdate Example
          </h2>
          <div className="component-display">{this.state.counter}</div>
          <button
            className="component-button default-button"
            onClick={this.increment}
          >
            ➕ Increment
          </button>
        </div>
      </div>
    );
  }
}

export default MyComponentDidUpdate;

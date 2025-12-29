export default function ParentComponent(props) {
  return (
    <div>
      {props.children}
      <h3>Parent Component</h3>
    </div>
  );
}

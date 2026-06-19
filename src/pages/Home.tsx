import Button from "../components/Button";

const Home = () => {
  const handleSave = () => {
    alert("Saved Successfully");
  };

  const handleDelete = () => {
    alert("Deleted Successfully");
  };

  return (
    <div>
      <h1>Reusable Button Example</h1>

      <Button label="Save" onClick={handleSave} />

      <Button label="Delete" onClick={handleDelete} />
    </div>
  );
};

export default Home;

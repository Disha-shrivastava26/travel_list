export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em> lets starts adding some stuff </em>
      </p>
    );

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const numPercentage = Math.round((numPacked / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {numPercentage === 100
          ? "Yooo you have packed everything"
          : `You have ${numItems} items on your list , and you have already packed
         ${numPacked} (${numPercentage}%)`}
      </em>
    </footer>
  );
}

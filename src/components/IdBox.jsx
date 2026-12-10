import { useEffect, useId } from 'preact/hooks';

export default function IdBox({ name }) {
  const id = useId();

  useEffect(() => {
    console.log(`${name} hydrated with useId() = ${id}`);
  }, []);

  return <p id={id}>{name}: {id}</p>;
}

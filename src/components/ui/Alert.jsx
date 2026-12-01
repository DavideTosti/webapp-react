export default function Alert({ type = "success", children }) {
  const success = "text-[#79D1D5]";
  const error = "text-[#C07D95] ";
  return (
    <p
      className={`text-center uppercase font-bold ${type === "success" ? success : error} `}
    >
      {children}
    </p>
  );
}

export default function Button({ children, ...props }) {
    return (
        <>
        <button className="bg-gray-500 text-white px-4 py-2 rounded" {...props}>
          {children}
        </button>
        </>
    )
}
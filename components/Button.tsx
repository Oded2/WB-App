type Props = {
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({ children, disabled, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full cursor-pointer rounded-lg bg-rose-600 p-4 text-center text-slate-50 shadow transition-all hover:bg-rose-700 not-disabled:hover:shadow-lg not-disabled:active:scale-95 disabled:cursor-default disabled:bg-rose-400"
    >
      {children}
    </button>
  );
}

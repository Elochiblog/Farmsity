/** Heading for a group of chips or cards on auth forms ("What type of business?"). */
export default function AuthChoiceLabel({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <p id={id} className="b1-b mb-3 text-text sm:text-lg">
      {children}
    </p>
  );
}

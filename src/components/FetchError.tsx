type FetchErrorProps = {
  message: string;
};

function FetchError({ message }: FetchErrorProps) {
  return (
    <p className="error">
      <span>💥</span> An error has occurred: {message}
    </p>
  );
}

export default FetchError;

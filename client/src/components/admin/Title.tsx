const Title = ({ title }: { title: string }) => {
  return (
    <h1 className='text-2xl font-bold text-dark-blue pb-3'>
      {title} <span className='w-12 h-0.5 bg-red-500 inline-flex' />
    </h1>
  );
};

export default Title;

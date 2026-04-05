const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="w-24 h-24 mx-auto bg-slate-200 dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-8">
          <span className="text-3xl">404</span>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <a 
          href="/" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all hover:shadow-lg"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
};

export default PageNotFound;


interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  type = 'button' 
}: ButtonProps) => {
  const baseClasses = 'btn-vintage inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg';
  
  const variantClasses = {
    primary: 'bg-vintage-brown text-vintage-cream hover:bg-vintage-darkBrown',
    secondary: 'bg-vintage-golden text-vintage-darkBrown hover:bg-vintage-orange'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
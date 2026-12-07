/** <Nota title?>texto</Nota> · nota de taller (.nota: mono 10.5px, minúsculas). */
const Nota = ({ title, children, as: Tag = 'p', className = '', style, ...rest }) => (
  <Tag className={`nota ${className}`} style={{ margin: 0, ...style }} {...rest}>
    {title ? <><b>{title}</b>{' '}</> : null}
    {children}
  </Tag>
);

export default Nota;

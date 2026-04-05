// checkbox.jsx skeleton
const Checkbox = ({ checked, onCheckedChange, ...props }) => (
  <input type="checkbox" checked={checked} onChange={(e) => onCheckedChange(e.target.checked)} {...props} />
);
export default Checkbox;


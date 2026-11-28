
function BoutonChoix({ texte, selectionne, auClic }) {
  return (
    <button
      type="button"
      onClick={auClic}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        padding: '10px 14px',
        marginBottom: 8,
        borderRadius: 6,
        border: selectionne ? '2px solid #11634e' : '1px solid #666666',
        backgroundColor: selectionne ? '#d1fae5' : '#f1f5f9',
        color: '#111827',
        fontWeight: selectionne ? 'bold' : 'normal',
        cursor: 'pointer',
      }}
    >
      {texte}
    </button>
  );
}
export default BoutonChoix;
import { Button } from "@hashithaniroshan12/bildor-pilot-ui";

function ButtonPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Button</h2>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
        Primary button variations using <code>bildor-pilot-ui</code>.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
        <Button label="Default" />
        <Button label="With Icon" icon="pi pi-check" />
        <Button label="Icon Right" icon="pi pi-arrow-right" iconPos="right" />
        <Button label="Rounded" rounded />
        <Button label="Raised" raised />
        <Button label="Loading" loading />
        <Button label="Disabled" disabled />
        <Button
          disabled
          icon=""
          label="Save Changes"
          loading
          size="small"
          variant="outlined"
        />
        <Button
          label="Cancel"
          variant="ghost"
        />
      </div>
    </div>
  );
}

export default ButtonPage;

import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  activeBgColor?: string;   // background color when active
  activeTextColor?: string; // text color when active
  pendingBgColor?: string;  // background color when pending
  pendingTextColor?: string; // text color when pending
  normalBgColor?: string;    // normal background
  normalTextColor?: string;  // normal text color
  style?: React.CSSProperties; // additional custom styles
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  (
    {
      to,
      activeBgColor = "linear-gradient(135deg,#6366f1,#ec4899)",
      activeTextColor = "#fff",
      pendingBgColor = "#1e293b",
      pendingTextColor = "#fff",
      normalBgColor = "transparent",
      normalTextColor = "#cbd5f5",
      style = {},
      ...props
    },
    ref
  ) => {
    return (
      <RouterNavLink
        to={to}
        ref={ref}
        {...props}
        style={({ isActive, isPending }) => {
          let bg = normalBgColor;
          let color = normalTextColor;
          if (isActive) {
            bg = activeBgColor;
            color = activeTextColor;
          } else if (isPending) {
            bg = pendingBgColor;
            color = pendingTextColor;
          }

          return {
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 14px",
            borderRadius: 12,
            textDecoration: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
            background: bg,
            color: color,
            fontWeight: isActive ? 600 : 500,
            ...style, // merge additional styles
          };
        }}
      />
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };

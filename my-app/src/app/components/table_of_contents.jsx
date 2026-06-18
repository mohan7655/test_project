"use client";
import { useEffect, useState, useCallback } from "react";
import { Typography, List, ListItem, ListItemButton } from "@mui/material";
import { TextBoxContainer } from "./styled";

const headingIndent = {
  h2: 0,
  h3: "0.5rem",
  h4: "1rem",
  h5: "1.5rem",
  h6: "2rem",
};

export default function TableOfContents() {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const elements = Array.from(
        document.querySelectorAll("h2, h3, h4, h5, h6")
      );
      const headingData = elements
        .map((elem, index) => ({
          id: elem.id,
          text: elem.textContent?.trim(),
          level: elem.tagName.toLowerCase(),
          index,
        }))
        .filter((heading) => heading.id && heading.text);

      setHeadings(headingData);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "0px 0px -60% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((elem) => {
      intersectionObserver.observe(elem);
    });

    return () => intersectionObserver.disconnect();
  }, [headings]);

  const scrollToHeading = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  if (headings.length === 0) return null;

  return (
    <TextBoxContainer
      sx={{
        py: 2,
        px: 2,
        position: { sm: "sticky" },
        top: { sm: "12vh", md: "3vh" },
        maxHeight: { sm: "78vh", md: "calc(100vh - 50px)" },
        overflowY: "auto",
        minWidth: "22vw",
        display: { xs: "none", sm: "block" },
      }}
    >
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        Table of Contents
      </Typography>
      <List dense disablePadding>
        {headings.map((heading) => (
          <ListItem
            key={`${heading.id}-${heading.index}`}
            disablePadding
            sx={{ paddingLeft: headingIndent[heading.level] ?? 0 }}
          >
            <ListItemButton
              onClick={() => scrollToHeading(heading.id)}
              sx={{
                py: 0.5,
                px: 1,
                borderRadius: 1,
                borderLeft: activeId === heading.id ? "4px solid" : "none",
                borderColor: "primary.main",
                bgcolor:
                  activeId === heading.id ? "action.selected" : "transparent",
                "&:hover": {
                  bgcolor: "action.hover",
                },
                transition: "all 0.2s ease",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color:
                    activeId === heading.id ? "primary.dark" : "text.secondary",
                  "&:hover": {
                    color: "primary.light",
                  },
                  fontWeight: activeId === heading.id ? 500 : 300,
                }}
              >
                {heading.text}
              </Typography>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </TextBoxContainer>
  );
}

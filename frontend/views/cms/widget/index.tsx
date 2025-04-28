"use client";

import { useContext, useEffect, useRef } from "react";
import DOMPurify from "dompurify";
import {
  ComponentObject,
  WidgetProps,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import WidgetModel from "./widgetModel";
import DeleteElement from "../deleteElement";

/**
 * `Widget` component displays a widget with customizable content and optional edit controls.
 *
 * @param {WidgetProps} props - The properties passed to the component.
 * @param {ComponentObject} props.item - The item containing widget configuration and content.
 * @param {number} props.index - The index of the widget in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the widget is in edit mode.
 * @param {function} [props.closeModel] - Function to close the model dialog.
 */
const Widget: React.FC<WidgetProps> = ({
  item,
  index,
  isEdit = true,
  closeModel,
}) => {
  // Access the CMS dispatch function from context
  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    dispatch: () => {},
  };

  // Extract component object and initialize ref for the container element
  const componentObj: ComponentObject = item?.componentObj || {};
  const containerRef = useRef<HTMLDivElement>(null);

  // Sanitize the HTML code to prevent XSS attacks
  const sanitizedCode =
    typeof window !== "undefined"
      ? DOMPurify.sanitize(componentObj?.code || "")
      : componentObj?.code || "";

  useEffect(() => {
    // Access the container div
    const container = containerRef.current;

    if (container) {
      // Create a new container element and set its inner HTML
      const newContainer = document.createElement("div");
      newContainer.innerHTML = componentObj?.code || "";

      // Function to add 'disable-tailwind' class to HTML elements without classes
      const addDisableTailwindClass = (element: Element) => {
        if (element.nodeType === 1) {
          // If it's an HTML element
          if (element.classList.length === 0) {
            // Check if it doesn't have any classes
            element.classList.add("disable-tailwind");
          }

          // Recursively process child nodes
          for (let i = 0; i < element.childNodes.length; i++) {
            addDisableTailwindClass(element.childNodes[i] as Element);
          }
        }
      };

      // Add 'disable-tailwind' class to all HTML elements in the new container
      addDisableTailwindClass(newContainer);

      // Replace container's content with the modified content
      container.innerHTML = newContainer.innerHTML;

      // Execute scripts manually to avoid issues with script execution
      const scripts = container.getElementsByTagName("script");
      for (let i = 0; i < scripts.length; i++) {
        const script = scripts[i];
        const scriptElement = document.createElement("script");
        scriptElement.innerHTML = script.innerHTML;
        script.parentNode?.replaceChild(scriptElement, script);
      }

      // Apply styles manually to ensure they are correctly applied
      const styles = container.getElementsByTagName("style");
      for (let i = 0; i < styles.length; i++) {
        const style = styles[i];
        const styleElement = document.createElement("style");
        styleElement.innerHTML = style.innerHTML;

        // Remove existing styles to avoid conflicts
        style.parentNode?.replaceChild(styleElement, style);
      }
    }
  }, [componentObj?.code, containerRef]);

  return (
    <>
      <div className="relative">
        <div
          className="w-full"
          ref={containerRef}
          dangerouslySetInnerHTML={{ __html: sanitizedCode }}
        />
        {isEdit && (
          <div className="absolute flex items-center gap-2 right-2 top-2 z-10">
            {/* Settings icon for opening widget model */}
            <SettingsIcon
              color={themeColors?.color3C3C3C}
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: (
                      <WidgetModel closeModel={closeModel} />
                    ),
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
              className="cursor-pointer"
            />
            {/* Delete element button */}
            <DeleteElement item={item} index={index} className="!pl-0" />
          </div>
        )}
      </div>
    </>
  );
};

export default Widget;

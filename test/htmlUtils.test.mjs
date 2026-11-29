import { describe, test, expect } from "@jest/globals";
import { escapeHtml } from "../htmlUtils.mjs";

describe("escapeHtml Tests", () => {
  test("Should return escaped html when characters to escape are in the html", () => {
    const html =
      "<ul><li>Review & sprint backlog and plan tasks - <h1>1 hour</h1></li><ul><li>(7:00 pm - 8:00 pm)</li></ul><li>Draft API documentation - <h1>2 hours</h1></li><ul><li>(8:00 pm - 10:00 pm)</li></ul></ul>";

    const result = escapeHtml(html);

    expect(result).toBe(
      "&lt;ul&gt;&lt;li&gt;Review &amp; sprint backlog and plan tasks - &lt;h1&gt;1 hour&lt;/h1&gt;&lt;/li&gt;&lt;ul&gt;&lt;li&gt;(7:00 pm - 8:00 pm)&lt;/li&gt;&lt;/ul&gt;&lt;li&gt;Draft API documentation - &lt;h1&gt;2 hours&lt;/h1&gt;&lt;/li&gt;&lt;ul&gt;&lt;li&gt;(8:00 pm - 10:00 pm)&lt;/li&gt;&lt;/ul&gt;&lt;/ul&gt;",
    );
  });

  test("Should escape double quotes, single quotes, ampersands, and angle brackets", () => {
    const input = `<a href="https://example.com?a=1&b=2" title='It's a "test"'>Link</a>`;

    expect(escapeHtml(input)).toBe(
      "&lt;a href=&quot;https://example.com?a=1&amp;b=2&quot; title=&#39;It&#39;s a &quot;test&quot;&#39;&gt;Link&lt;/a&gt;",
    );
  });

  test("Should return the same string when there are no special characters to escape", () => {
    const text = "Plain text with numbers 12345 and punctuation like . , ! ? -";

    expect(escapeHtml(text)).toBe(text);
  });

  test("Should return an empty string for an empty string input", () => {
    expect(escapeHtml("")).toBe("");
  });

  test("Should convert non-string values using String()", () => {
    expect(escapeHtml(42)).toBe("42");
    expect(escapeHtml(0)).toBe("0");
    expect(escapeHtml(true)).toBe("true");
    expect(escapeHtml(null)).toBe("null");
    expect(escapeHtml(undefined)).toBe("undefined");
  });

  test("Should not double-escape already escaped entities", () => {
    const alreadyEscaped = "&amp; &lt; &gt; &quot; &#39;";

    expect(escapeHtml(alreadyEscaped)).toBe(
      "&amp;amp; &amp;lt; &amp;gt; &amp;quot; &amp;#39;",
    );
  });
});

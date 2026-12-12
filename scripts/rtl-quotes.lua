-- Pandoc Lua filter used by scripts/convert.mjs.
-- The only text transformation allowed on the source: ASCII angle quotes
-- become typographic guillemets. << >> -> « » and, for the one nested
-- quote in the Whish feature (<<... <ويش>>>), the inner < > -> ‹ ›.
-- Everything else is structural: unwrap Word's dir="rtl" spans and split
-- paragraphs that Word joined with double hard line breaks.

local function fixquotes(s)
  s = s:gsub(">>>", "›»")
  s = s:gsub("<<<", "«‹")
  s = s:gsub("<<", "«")
  s = s:gsub(">>", "»")
  s = s:gsub("<", "‹")
  s = s:gsub(">", "›")
  return s
end

function Str(el)
  el.text = fixquotes(el.text)
  return el
end

function Span(el)
  return el.content
end

function Para(el)
  local out, cur = {}, {}
  local c = el.content
  local i = 1
  while i <= #c do
    if c[i].t == "LineBreak" and c[i + 1] and c[i + 1].t == "LineBreak" then
      if #cur > 0 then table.insert(out, pandoc.Para(cur)) end
      cur = {}
      i = i + 2
    else
      table.insert(cur, c[i])
      i = i + 1
    end
  end
  if #cur > 0 then table.insert(out, pandoc.Para(cur)) end
  return out
end

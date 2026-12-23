(()=>{
'use strict';
const woodContacts="ZVgmJ1k0Yew5OOw+7f8/P/85//88Of8r//8rLv8y//w2NPwz/PwzMfwx/P8xL/85//85N/89//8+Rf9V//9TUP83/3s4NHY9dWc9QWw3bno4Nnc8ef8+O/8z//8xMP9G//9HSv9J//9MR/8///4+Pv4z/v00M/01+f82PP86//85OP9K//9KRv8w/9oxM90+22Y9OF8qX2wqJWYmCxMHBhAFDQ4GBg0FDw0GBBIIFQ0HCBIGEhYGAwwCCAcBAxIDDg8CAg0DDBADCSEJGR4HBhsLFx8KCRsGFwsFBg8ICg8HChgIDgoEBxAGDhMEAxAEEAsECRMIEyEIBx4IHx4ICiIJIh0JCRwDGRECBBUDExQEBBgIFxcIBAsECxEGBRcEFAoGBhAGChEHBxgEDAgDAwkEBQcDBgwJDAwSFA4OCwcNDQcbBwoYHQsUCAAPEAAEAAACAwAGAAADBQEJAAAEBAACAAABAgACAAEAAAIAAwIAAAMABAUBAQUBBQQBAAEAAgAAAQAAAAAAAAAAAAAAAAAAAAAAAAEAAQEAAAEAAQAAAAAAAAAAAAAAAAAAAAACAQQFBQQOBQsPEQ0UDQ0SFA8VDgYUHQoXCAgSCgUUBAoRFQ0UIRhRUBc/GixCQixILSFLTyNbIg1bWg06DBE3NxEdCw4UEw4PCQgKCgcIBQQFBQQFBAMFBAIEAgEEAgACAQIDAgIDAwMEAgECAwAEAwAEAAAFBQADAAIDAgECAQABAQABAAACAQAAAAACBAEGAgMNBgEHBggREgkUDRkcEBAaFx0mJBw2HyI+OyBSIRtVUhlXGyZZWiZTJCNSSx5PYVDGw0mkSU6jp1KjUVyio1y9Wzq9ujqvMxqqrhliFhJcWxE4CgkpJwkhBQQXFwQKAwMGBgMEAwMDBAQEBAUEBgcHBgYGBgYGBgYGBQUFBgMGBgMEAwMDAwMDAgECAQEBAQABAgMCAwUDBQYIBwkHDA0PEhQZExAvFB83PyR5Kz6DikPIRV7GxFvDWmC/wWGlYFmipV2zXWC0t2TJvJr7+57vn5zq65jZm7fY2LX9t6v+/q3/qV7//2D/VTP//zb/IRv//xqxFQmprAkdBAIPDwMCAgIBAQIBAgMCAQIBAwMCAgMJBAQJCAQIBQQJCAQIAgIJCAIIAQEICAEIAQALCQACAgQJBwQMBwoWDwZkDimAfij/N2///2//f73//7j/urn//7n/u57//57ena/g36rlr7/q6b78/O/v7e7W69rRzNrB2f69wf2E/v+BgP///////////////////7D//7X/qhz//xXqEAPl5wMSAAELDAEOAgIMCwEKAgkKCwoKCQkKCgoLCQkNCwkLCAcMDQgJBwgICQkKCgILCgIOBwwaHg7/EGf//3f/gv////////////////////////////+D/96Qj96m3+ausOfd6v3j4/3z7NOgodWhyb+bn8V6wIN2boBtfv9pav9e//9jYv///////////////////+7///T46hv6+Rs2FBgwMBgoFxUoJRMWDw4RDw0ODQ0ODQ0RDg4QFRMWFQ8YFw8XEhUfEwsdEBUiKhw1K/9AN//5///5+f////////////////////////9Y/4JaWoRqjaRxcKGdrtmkpNm63vC9vfKeoKCFhaB8nnl5eHiAcG55eW1gal5cXF5aYf9WVv9o//9qa/+P//+Miv9p//hmZ/pI+Tk8PTo7Mio0MyouJhYrLBYkEA8gIxAlEBQkIRIgDhAdIBMhExQhIxUvFh8vOig9KjU/PjU7OPk7PvpJ+P9OT/9z//91d/+q//+np/9h/1lfYFlqWmpramhucJ5zcJxyp714eL2AvZ6AgJ+FhX6fnH6ReoOOjYOYf2iXmGh4ZWR7g2iMZ3SRgmyLcJCJh5GGi2uHhGtvaUxwbUtmQUBcWT1TODRNSjFZMipaWitYLS9aTipRJiZRWStVLi5ZSCI5JzM9SD5JQ0ZORT1JREBOTD9QRlBbaFh7XXaEd3KFeKqLhrSFqGiMimiNZ3GTknGAd3iCeHCLdXKNiXGUeIKYk4GVgYWanoWerKD//6D/n6v//67/rJP//5D+jpf9/Zf9l5z9/p/7nJz7+5z7l4P9/IHtgXnt8H3tenXs7HbScYHNzH+oe3qjpXymfH+mpn+mfnefoHerdmSrrWWuZGatqmTCY2nBx27IbXHGxnHFcIPFwH7qgY7r8Zb7mJn8/Jj7mJr7+5v+nIv9/Yv9i539/aT/pKv//67+ra3+/ar/rK3//6z/ifZ6////if/2////if//////if//////if//////if/////+if////75if////nuif///+7Uif///9TViZL//9XQiYOS/9DZiY+D/9nbif+P/9vlif///+Xrif///+vrif///+v5ifz///n/ifz8////if/8////if//////if//////ien/////iXzp///////////////////8///////////////////////b///i4v/O///JyP/I//+go/9r//9mY/+V//+bnP+S//+NjP+C//+Vlf+D//+HiP/5///v8f////////////////////////////////////////////z///z//////////////////+H//9r/4Mn//97/zr///7//v2j//2v/YJn//47/nor//4r/h3///3//nYb//4b/jP///////v///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9j//9b/2cD//8P/w////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////5Rn/2b//2T/Yyr//ykl/yTT0yW5Iy25ui+NvI///5n+//3///7////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9//3///3//e3//+//7/r///3//e7//+7/7ZT/iCBcIA5bWQ4BWQEjIQAAIQAeHgAoAAYoKggRKhGGjBX9FVT8/V3x/fL///X/9P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////I/8j//8L/x5H//4b/ij///zsr/yz9/yntKx3t7hwl7iX//yLrJCPr6SOKJSKNH3MSHxMNDA8CDAEBAAIAAgMAAAMFAwUGCAcOBw0PFBE7ETRPWj/xP/vy9Pz/8//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////G/4vHwIAnvyWFhCQ5Iwo5NwkoCQcnJQcJJQkXGAshCwkgIAkgCR0fIB4gH3Yfd/85djcSDzECMxgBAhwFAgUDAwQDAwQFBgQLBQYMDAgNDg83ORD1QPf7/Pn/+v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+J/4KMfXIjcw0kIQsHIQcJBgUFBgQGBgQIBQcICQktCiYJCSUdISodHzB6L/94/345exI3MQ8IMwcZHAcFBgIFBAIDBQMCBAMGAwYGCAgOCQ0OEhH3D/r0+vb/9vr///r/+f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+E/w9/cwwEcwQNCwQECQIGBgMDBQIDBAMHAwQHCQQtBAMsJgQpAzorMUKBL37/dRUSFwwTEAoHDwYFBQYGBgUDAwUFAwUDAwUGAwUFCAYDBwQKDgP8Awn89woN9g/5+BAi+CL//yX/JvT///D/8P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7//v/////+4H//3L/dyP//yIR/xL//xAF/wUNCgQFCgQDAwUFAwUCAwYDBQUDAwYEBgMDAwQABAACAgECAgI3OQJ3AhZ7FQwKFAsLCQkLCQwHBgsLBgwJCQsOBwwHBwsLCA0ICAwLCAsFBAsLBAsJCwoLCgwMDQwJDAkaHQgIIAjy7gj/CB///yJf/13//1/j/+L//97/4nv//3/o/+n//+r////////4//j///n////////////////u//H//+z////////8//z///z6//n///v/+/v///v/+TL//zAZ/xj//xn/GRT//xQX/xd0bhQeEw4dHQ0ODAsODQoJDQkFBQkHCQ0HBwwLBwwHBwoHCgwHCAwKCAsEBAsACw0AAQ0OAQ8AAQ0NAQ0UDhwMGhsLDB0YCxcMDBcUDBQMDBQcDB0PECARHx0QER0cEBoODhsOGRkNDhoTDhMMCxMNCwwJCQwIDQ4JCQ8bDAsbHgxXCxFZWRENWQ3e3Qx0DA50dQ4VeBbv7xf/Fxv//xr6GyH69yH/ICr//yn/LHr//3b0dh308x0f+SD//yH7IRz8+xwc+x35+hwV+hX7+BIN+A0vKw0VDQgXFgkSFhITEhIREhEVERIMEQ4OCxENEBIMDRMdDBwLDB4QHhUQEBYUDxMNDRMQFBYQERgfEh8ODh8gDR0ODh4PHR0PDx4cDxsOI0xMJE4lJE0gUEQhIEMdQ00dGkguHzUpKDQxJi4jIi0gLDggHzgzITYhIDIYMzUZGTUwGDAREC4VEBUREBQYEhoSDxcSFx8REh8NHyYNCyQbDBwPDxwcDhsUFhoVFBsXFxoZFxccHBclFx0lJxsVJRZrbBYQbw8bHA4RGxQcHRIYEhIZGREZEhkYGRgXFxkSEBkPFyAODh8MIRwNDRwVHR4VFR4WHx8WFh8TICoUFCoXKikXFykvGDAmJTEbLzIaGjNAGkEZGUBEG0kdHEYlQ0ojIkojUFInJ1FOKFAoKFBPJ00kWJVYkYRTV4hKhXxISX5ThpdYWJc9j2s4N2s0aXYyM3ZAd3NAQHM8dF08PF0+Xl8+Pl84XFo3NlsaWUwZGU0eUVwgIFxJHkcmJ0UvRUYvLkU0KzEgIDAfMz0gID04HjIbGzMvHjEdHjIsHSofICoYKjUYGDU+GUAVFkQYPEAWFkNEGEYVGEsjRjsgIDtMH0obHEo9HUAmKUIjQUUjI0dFI0UmJkcnRFklKF0yXV8yM18yXlMxMlRqMWk2OGo8bYA+P4FOeXhJS35Pe4pOT4xyUHRYWnZdcIxYWI2VWJVVVZSSV5RWmbGMsaWOjqSFpK+Fhq2XrKCWlqBxoq5ycq6AsqaDhKimgqR9fKNlpaNlZKJmoaFkY56haqppaauuY6VWVaSiU6BdXaBKpaFNTqPUTd5OStw54Ms5OsxFzfJFRfL1R/ZCQfbzPfE5OvEz9/8xMP87//89Pf9H//9ISP/4SvlPTvj3TvdOTvfjTuNCQ+KYRaBXVpxImq5GRq1KrplLS5mZS5hKSpiYSplhYpljl5ZhYpSSY5VYWZWXWppxcZqacJmDgpmCn6uKiquoiqiYmal/qbh/friauLeambe3mLagora3m7CYvf+y//+xsP//sf+6uv+u//+urv+5//+6uf+w//+urv+s//+vrf//rP+qqv//q/+rq/+t//+pqf+q//+vsP//sP+tr///rv+qq//a///Z0///3v/S0f/k///t5P/3///4+P/2///19f/////////////////////////7///09f/z///y8v/p///l5f+l//+iof//pf+4uf+k//+gov+i//+kpP+k//+npf//o/+jpP//ov+gn///o/+mpf//pf+lpv+y//+wsP//r/6rrP67/v+8uv/7u/u6vPv6vPq8u/u9+/++/////////f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8///////++////v/9/f//////jnlkd2BZZlY+Wzw3VTYuUy4wVzE2YDdCbkVafV6Bloa/scTjx+Xz1vX53/r74/v64/r44fj04fPu1ezkw+HBqbytXnM4c1E4UFYkVjIkNEwbTCIbLjMXMxoXJSYYJhcYKCUbJRgbLSggKBwgOS8qLyIqUTw7PCw7eldpWEFqv4XHhXTH58r0ytP0+ez/7Pj//vv/+////v7//v///f7//v//+/3+/f/++Pv9+/798vf5+Pz56/Dv8PjvyebJ5+vJr72ivb6iNE0oTUEoIC4YLiIYGB4SHhYSFRcQFxEQFhUSFRASGRYTFhITHhoXGhQXJx8gHxggOSovKiIvZj1aPjRax3TKdGfK9tb21tf2//n/+fn//////////////////////////v///////f7+/v/++v38/f788Pn0+fz0y+3R7fHSor6jvsWjJT8fPzYfFiARIBoREBUMFQ8MDxAMEAwMERAODwwOExEPEQ4PFhMLExALHhcQFwsQLSAmIBEmWDJAMitAymi7aE279tj22Mz2//n9+fn9//////3//////////////////////////v///////P7//v//9fz3/P/30/LZ8vTZpMWYxcuYHjUYNSkYDxkLGRQLCw4IDgoICwsICwgIDQwHCwgHDw0HDQcHCw8JDwgJDwsMCwkNJRAWEA4WPik6KRo6u0y6TEe69s3wzczw/fn3+ev4//37/fj7//////v/////////////////////////////////9//5///52fTb9Pbcl8uVy8+VFygUKCEUChMIExAIBwkECQcEBwcDBwQDBgcDBwMDBwYDBgMDCAcDBwMDDAkFCQMFFg0UDQYUORk0GRc1ukapRkOp9M3nzbzn9+z37Oz3+/j7+Pj7//v++/v+//////7/////////////////////////+f/2///23PbY9vTYlc+Pz8qPEyARICoRBw8FDw0FAwYBBgQBAgMBAwEBAgIBAgEBAwMCAwECAwMCAwICBQMDAwIDEwURBQQRNBYxFhUxqUKuQj6u573nvcHn9+z17Oz1+/j7+Pb7/vv++/v+//7//v7////////////////////8///89v/5//z52PTZ9PfZj8qcysqcESoRKioRBQwGDA0GAAQABAUAAQAAAQAAAQEAAQAAAQEBAQABAQECAQECAwEFAQIFEQMOAwYOMRQvFBEvrj6bPj2b57LnsrDn9ez47O34+/b89vn8/vv/+/3////////////////////9///9/P/8//38+fv2+/v22PfZ9/rZm8qaysqaESsVKy8VBg0HDRAHAAUABQYAAAAAAAAAAAAAAAAAAAAAAAAAAgEBAQABBQIEAgIEDgYPBgYPLxEtERItmjyUPDuU56/ir6ri+Oz27Oj2/Pn7+ff7//39/fz9//////3////+///+/f/9//79/P37/f379vvz+/rz2PrW+vDWmsuZy8qZFzAeMCwdBxELERgKAAYGBgkFAAAAAAUAAAAAAAAAAAAAAAAAAQABAAABBAEFAQEFDwYRBgcRLRMuEhQulDqIOjyH4afXp5vX9efw593w+/b49vL4/fv6+/n6//39/fr9/v/9//39/f78/v38+/34/fv48/ry+vfxyvDF7+7FmcqWys6WHy87L0o7DBoRGjMRBgoICg8IAQYEBgcEAAADAAQDAQAEAAMEAQEFAQQFBgIKAgYKEggVBwwVMBU4FR44hzt5O0N41Ja/loi+7tvf28ff9vDt8OLt+Pfv9+7v/Pn2+fT2/Pz1/Pb1+vzy/PXy9/rt+vHt8Pbg9uvgwu3N7drNlcGPwcCPP09ZFjs/DRQuCAwlBgcgBwYfCQciEgkqIBQ3PiNPeUNtuICR172w6NrE7+rQ8e/V8PHW7e/T5+zK1+W6xNSfi757kYBheF04YzUnSCQfPx4cPBwcPBwfQSAlSicxWjNMcFB6jICxqLXWvtrmzejv1vDz2fT02fPx1fHsy+vgud3DoL+xYH9If3tIMVQaVD4bHiwMLBcMFxwIHAsIFRYGFgcGFhUFFQUFGBYFFgUFHhkIGQUIKR8YHwkYQywsLBosc0pnSjNnsYHHgXXH3bzsvdHs7eLw4vDx9vD38PP4+ff69/j6+fr++vr+9/n++f7+8vb89v786PH08fv0zOXi5vHit8XIxdvJR3o9eoI9GTsVOzAVCxUIFRIIBwoECgcEBAYBBgMBAwQABAEABAMBAwABBgQCBAECFQcGBwMGKBceFwceYy9oLyRoyHXOdXjO7tTr1Nns8+n46e/4+fT89Pn8+/r/+vz///v/+////v///////f7//v//9f39/f/95PPv8/vvzN7b3urbPYFGgYFHFC4SLzkSCBEFEQ4FAwYCBgQCAQMAAwEAAAEAAQAAAQAAAAAAAgECAQACBgMEAwIEHQcQBwUQZiJQIhRQz3m7eXS77drx2srx+fD68PT6/Pr9+vv9//z//P3////////////////////8///8/f/4//v58Pz1/Pf13evi6/DiRoFGgYJGETgYODgYBQ0MDRUMAQQBBAsBAAEAAQAAAAAAAAAAAAAAAAAAAgABAAABBAIEAgEEEAUOBQUOQhRKFBJKvHTIdF/I8cv4y9f4+vT79Pr7/fv/+/z///3//f///////////////////P/8///8+fv5+/z59vfv9/jv4/Hn8fPnRoJHgoJHGDgYODgYDBQMFBUMAQsBCwoBAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAABAEFAQEFDgUTBQUTSRJGEhdGyV7JXlvJ+Nj32Nf3+/r++vn+//z//P7//////////////////////////P/8///8+fz5/Pz57/jv+Pjw5/To9PXoRoJWgoFWGDghOEYhDBUQFRwQAQoGCg8GAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAABQEFAQAFEgUSBQYSRhdEFxZEyVvHW1jH99f319b2/vn9+fj9//7//v7//////////////////////////P/8///8+fz9/Pz98Pj4+P346PXp9fXpVoBLgHJLIUYPRjwPERwGHAwGBw8DDwUDAAYBBgIBAAAAAAAAAAAAAAAAAAAAAAAABQAFAAEFEQYMBgUMRBZCFhBCx1jEWFbE9tb11s31/fj9+Pf9//7+/v3+/////////////////////////P/+///+/fz9/P79+P3v/fzv6PXa9eraSnNNcnFNDzwSPD0SBgwGDA4GAwUDBQYDAQMCAwMCAAEBAQIBAAABAAEBAQACAAECBQEIAQMIDAUTBQkSQhBCEBhCxFXHVVbH9c30zdX0/ff89/b8/v3+/f3+//7//v7////////////+///+/v/+//7+/f78/v387vz0/Pz02urW6fHWTHBEcGBEEj8XPjgWBw8JDxMJBAYFBggFAgMEAwQEAgIDAgQDAgIEAgMEAwIKAgQKCQMNAwoNFAoZCg4ZRBlIGR9IyFXJVVvJ89Xv1dfu/Pb79vL7/v39/fv9/v7+/v3+//7+/v7+/v/9//79/v78/v38/P34/fz49Pvq+/fq1fDF8OXFRWFhYXJhGDssOlQsChQTFCYTBQkLCRELBAUIBQoIBAQIBAgIBQQJBAkJCwUMBQoMDwwSDA0SHBAqEBQpTCFfITBfyFqqWm6p7dTi07bi+vHt8Oft/Pv2++/2/fz4/Pb4/f34/fj4/P34/fj4+/z1/Pf19/vt+/Tt6PXa9eraweK94tO9YXJ2MlxWGS4/ERcxDRAqDA0mDQwnEQ4sGBI2MRpIZjViqGyG3K6p7d/C8OjS9PHa9PTd8/Tc8PPX5+/L0eW4tc2ZgnJucGFVgWBpYlRTX09Qemdsk4KPa25ynpyhmp2umq6umq6tiqCeorKXZm1WcWBZRlNAU0RARTw0QDo4QEEpOS4iMjAhQCkuR0JBTDVKgniAW1JhcW1xfXuBr6rIoKC/w7TatMzawsLXyN3dz8/VwdPFsrOzu7+7oryRrK6ASFNES0A+KCskLCgkFxkOGxcPDRYKEggIEQ8NEg4QPCgpGhcbV0pVTjpagHmAfHqDxqfqpabp7d//3/T/9fX/9P//3erq7vzux8u4yd22gq94rp13MjUwOTg0FhoTGhcTBggABwUABAQDBAADAwMCAwIDDwsNDQsOTS4/LSY9gHeAcmN676z5qan4//P/8/v/////////9v/5///5ueWr5/KtcJZukH9mLTIsMzIuCg4IDw0JAAEAAQAAAAAAAAAAAAAAAAAACgcJCAcKPSQ+JCQ/eWd6b3CE+Kz3rKz3//7//vz//////////f/9///+rvav9vexY3xhe3xhKi8rLy8rCAwKBwkFAAABAQEBAQEBAQECBAIGAgIECgYLBgcLQyI1Hh8wgnSBdGWB7afirq7o//z//PD//////////f/w//3vruyl7N2lWnlbiYBqMTU2MzUzCw8OExYRBAUFBAYFBwcQBAULCwYNCBESFRIXEhUXNyU4IiQ0gWd+cHCI1am6oJyw/ufe6tLh/f7t/ujp5v3V/efVnten07afaoBshIxwRkhXKTM2JC83PU5FGh4rGywoGhEiGCgrHh0hGiQeLis8Ki87QDBAMD5AiHCEW1ttpJKSk5CUyraqw7S4182q1bKxstKf0qGfkp+PpZGWdI+AiYZ5SkdAUVxWOkJDQjxHO0NMSj1TS0lQaVpkeXVzjImBhYZ6jY+EiIJ2eIFuiKaSQkRBpq6lLSkpKyshFxgcMSAr9fj7Hx4aKh4lGhYcIyQsJx8eHhkfKR4b+vD23ZCzGhcmJxcXJhcmKRgpFxgnJhcXP0hHKhcoFxAlJRASgGjC+PD6EhInIRIjEhIl39LcEwcoKAYPHRAgKA4Pdk92Jw4PHA0eMhMcXj9fJBUNoqWtMRQkOislc1lfICYsPjlCKn00SJtKf8I23unVxPYlg+2J6vs3Pvo9+f8yNv//Nv85Tv9H//83oP+n//82Tf9T//84Mf81//83N///pv+XNv/9Ovs+N/3hOOIy5vnd51IwOWBDP0pEO0E2OC0rOUA6jZueQkIwNTc0wdDXNTo5S09EKSkgMjIoRjtJNikjLh0rKBwbLB0hHhopIyI1LR0hGhkdIRwcJR4mIBsfGxgfGhQVIhkbGRYPGA8WFQ8PFg8WFQ8PFQ8VFA4VDw4VFQ4PDg4PDw4DDwMQEAMPAwMQEAMDEAMQEQQFBAQFBQQNBQUNCwULDAsMDAsNDhIPDREMExEcEAwLDRENFhkoFRUhIBUlHSEhKyp9KaN8h63In/i7x/nw+f/v6v/7///7+v/////////////////////////////////////////////////////////////9/f/i///j8/9P//9YYP9D//9BOf//N/8sQP85/+o2NerzIf8iNfA77q82JaUlpy8vMTUoMRElKxYkEBAdFwsXExMgHBAbIyAiGBcXFxcXGBgYHhseFRYSIBgeEhAOEw4TEw4ODQkNDAkNDA0MDA4JDAkNDQkJDQkLCwkLCAAKCgEFCgQBAQUBBQABAgEKAQYAAQkEBQMDBQIEBAQEBAMWBBQIDhITElwREVAPNQkPDg43DzEMDTIpECUSESkeJR4iKCOgHyKWlyL1Jbr4+b3/+v/////////////////////////////////////////////////////////////////////////////////////////////////////////////q///q6v/z//zy7v3t7uSwpect6jUxKywOMRwRDxkPFhMMFBoUFxISDQ0MCQkTFAoJFQoVFQkUCgUVEQQKEgQQDwQMAgMKCQIVCh0IBhhZB2AKCmhHClUHBj4IOlQICFM6CDkBAjx8A5ADA4IpAyoBASgDH6IDBKIBhdAAANEB0+kAAO3sAOwLEfNQ8f9MMv/uO+8FCf/7DPw2Jf80/+Y0Heb7HPsgIPsc/FkbIDvTQ+rW1PK32KL//6KZ/57//57////////////////////////////////////////////////////////////////////////////////////////////////////////////9/P/9/f3i4/054jk4Mi9LMUobGUodFxkUGB4SHA4NDQ4MDwYMCgUJBQwICwcHINgGB8YYBhYDAgVkAmQEA1cXVcUYGMpYw/tQUvvcT91GTOTJPLxlZbz7X/JAQv//Qv+Hh/86//9QSv+f//+Mkf/X///Y1v/a///j3///3v/d3f//3f//////7//a3//O///W1v/i///d5v//6v/u7v//8PlWS///Qv/l5v//zf+5tv/3tPipoff/95L//6n/qZj//5d8/03//4HD/7X//7v/tWz//2z4//v//+v/8P/////////////////////////////////////////////////////////////9//j9/fgx/TQ5VPRl//9TXfk6//8wIv/7JPsaGvMS98ATEbE1CDoTFjjLL/XYze8X8OkXC/P2DPdTSfWs7eWrv97/rv/7/f///f/i6v//6v+wvf/r///r5v/////////////////////////////////////////////////////////////////////////////////////////6///6+f//+f//////////9f/////39/+P//+FlP//n/92ov9z//9fcf//cv+7yf9c//9Zc///c//6+v/2+P////////////z//f/////////////////////////////////////////////+///9/v9K//pL////9fvt+P//////+//w///38//B//+2y///r/ZCM/nx///v7//o///07f/29v/y9f//5//l1v//0f/5+///+//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////5///5+f/////////////////////u/P////n///P////////////////////////////////////////////////////////////////////////////////////////3//////////////j/+v/6+v/6///89///+P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////y9f//8v/////////////////////////////////////////////////////////////////////////////////q/f///f/p6f//5f/4+f//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+v////////////f///v///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////P///X///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3////8//z///3//////////////////+T///D////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////y//j//+9x/xXt9ln//P////////////99/3z//3T/cv////z//P///////83//9GE/4f//4n/iv///////////////0X//0r////////////////7//v///v////////////////////////////////////////4///7//9M/0r//03/Tf///////P////8N/w3x6wj/Ehf//x//Hv////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8N/xDz8xGE9G8TWH//O////////y3//yJiJxpwZhb/Fo///5v/kSr//ycP/w/JwRLRwdKFitX/1f////////b///xF+zpGUUD/PP////f///////+D/3n//2bP/8r//8r/yv////////////9J/0n//0T////////6//////9F/ydFRiMYRhj//xv/HDn//0oMOe4MCuMS8+sLOOP/+fn///j/+f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8s//81HP+L//+Jjf//mP/39f//9P85MP//Nf8lJP//JP9YUf//Uv8vJv//Jv8hIf/e///X3f/////////0///18/8+//8+Pf////////////////////99bv//Xv/Avf//vf////////////////9BSv////////////////////8qKv8n//8mKf//KP9IT//c///m4P/l///l3v/2////+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9a/0H//zf/Qnn//3n/f////////////////////P3//P////////////////////////////////////////////////////9m/2s3KEnzHfNOY/H/VP//////////////+////P///////////////////////////////////////z3/Nx3//wwK/wr//wphCwRkWQJVY1b76F7/W9v//+pP/0//+2L5/PX///f/+v/////////////////////3//T//9v/z67/LzIVTTApBAUDAwACAQABAwIBAgU3BCZbNA4eSh/i5Rk2GRU/dW3uberu8/X/+v/////////////////////+///0zveu752YSmI6VEQ/EhQOCAYFAgEBAwMCAAEOAQUPAgQQBgEVEAAQAhERYUf1Nufz9Ov/+P/////////////////////+////6Pae9pN6fPg6+ct6EF0NEQ4JBQ8ECAMFBAQDAwMDAwUIAwQHDAoVEB8kWFHcLjnU5Wr9i7f+/+f/w/r/////////////////+v/F//i0+/mn+f+Cgv//bP8hD///If8TE/8T//8GFv8W//8PD///Hf8uK///Pf9JcP/5j/m8zPn4uPj2//j//f/////////////4//n5///////7/////////////+L///v/9iX//yD///////n///////z/8//+/////P/////////////////////////////////7//////X//////+D///X37Ar38xD/7f8MGvv/+v//+P//////7v//9P/////////////////////////////////////////////4//b6//9g/2jX4U8L8AwFBBjPE9D/89Eq8yr//yD/IVb//4//h/T///7//////////////////////////////////////7n5wGn3/xlRMA1tRQEAQAAAEQAAEgDBwAAXAAAgEgUQEg5VoDX0n/P0/v3/+/////////////////////////////zh/+//uGllXz5bJBIKHggIAwcDBwQDAQIAAgIAAAEBAAAAAgESAAAJRS7VMsTz++///P///////////////////////////PXg9rXiU+7PXdQ+HqYoFh4PDxgXDxkLChkKFQwJCA4ICQgJCwsPDRYRFhstKUfF5qX9ga76/+b8//7/////////////////+P/7+P67+P7/8v+al/8z//8kJP//K/8pKf8d//8REf//Hf8VDv//GP8fHP//H/8ve/2r///U9//+///+///////////////////+//73//////j///////////////////87/yf//yX///////b////////////////////////////////////////////////////////8//z+//////b///gr/yn//zD2//YmFuf/Hv//9/////////////////////////////////////////////////////////qa/5n8/1vwYATt9gEA/wItMAT7L/vr3Pr/3f///////8T//6L9//r///7//v////////////////////////////////v/+fSZ91WeVSAFRAQAAAEBBAAABgb7BAz37gz4DRX4/w2tCyybrnf7iPn5/////f////////////////////////////////z672kn+SFMHwgFFwMEAQMCAQEBAQECAQECAQEGAQIFAgIAAwcohU97d2z7/br/rfn///////////////////////////f+87j7TkIqWDMiCxwLIx4OCRcWCRUICBQUCBEICBILDxAHDxcLEhUFO05qeICTbVzQlOP4//X9////////////////////9vHA9LXIS+E16/8gIP/WL9YsH9baI9oiGdrWItshIOIh1v8XF//kIeQlNOTlbul7Y/DX5f/i4v//+v//////////////////+//r7++h//////////////////////b//+/h/93//+j///////////////////////////////////////////////////////////////////////////v////1/w31/w7TDv/Tw/X/9P////////////////////////////////////////////////////////////////////+a/5H1/4AN/xILDBn/DP//7f////D///Bo/2v//33/gPj///r///////////////////////////////////////n//cT//4yJkwWQfQAAdAAJDwAAFAD//wDuAAju+AZpBhZpfzv7fPj5/f//+/////////////////////////////////3//FXATT26jBYFMi0WAQkEDQgEAwQDBAQDAwQEAgMCAgIDAgQOTi19N2X2/s7///////////////////////////////WZ/6/9avPIS7g7LZMos0MyHSsiGh4SEh4eEh0SFCEPHR0QECURQkolO2VtOmx/vKf7eNf2/uv////////////////////68f+a//eY7P+W//+il/9F//82N/8v//8jI///L/8vIv//Lv8wPf9F//9TYP9o//+AgP//kP/h9f/////////////////////////////w//////////////////////////94/3f//4D/gP///////////////////////////////////////////////////////////////////////////////yv//y7///9wgP//h////////////////////////////////////////////////////////////////+7///gg/x3//xEuFQ4hMRj/Mf////////////////b//+//8vz///3//f/////////////////////////////////////y/5Px81UL8QoVCQMOBgMLFwEBGQL//wT/Bgb//wYc/xj/3En86Pv9/f///////////////////////////////////////29D/juQTxoGJQgOAwQDBAQDAwMDAwMCAwMCAwQCAwocBw4UVEmoSJ37/9r+//7///////////////////////3///K3/73/ZtVXSDojHjIoHicSDxwaDhkODhoaDRcNDBYVDRYSEhYWERcdSzhdPU2U1KDv2u/+//3/+//////////////+///75/re8OWozv9T//8+Pf81//8oKP//Lv8sLP8o//8cHP//Jf8lG///Jf8mNf9X//9vb///oP/v/P//////////////////////////8//M///////////////////3//P///b/9vf///H///////////////////////////////////////////////////////////////////////////////8//zf2+0H/+v/5+fb/9v/////////////////////////////////////////////////////////////1//j///z/+37//2k7dAY0QBv/Hv//+f//+P/////g/+D///P///////v//f////////////////////////////////////f293z5/UBdRghjUgEGAgIGFgECIgb//wgI/wj//wU+/z7r5Xz87fn//f7/+//////////////////////////////+////+NJJ9kJ3USMROwgIAwQDAwQDAgMCBAQCAwQEAwUDBg1LBwwqfT78SLj6++7/7P/////////////////////////////9/fb8tUA4ujw7GRwaHh0UDxgYDhYODBUWDBYMCxYMFBQLDRUXFxIaYEuCRGi17bL/uOz///////////////////////3/++Lr2YLjQe057fUtKvUp9fYfKvYp9v8bG//tJu0oGu3zKPMkGfPyJvIfIvLlL+Vdj+X3ovfo/vf////////////////9/+/y0e9x7+1a///////////////////u//X///T/9SP//yv///////////////n/9/////v////9///////////////////////////////////////////////////7/wn4+hgpGP8oP/r/P////P//////+v//9P//+v////////////////////////////////////////j//t///9Ip/yX//xob/xkGHC78H/r5+/n/+eL//98+/zz//1r/VOH///j/9v//////////////////////////////////+/rb+YjkyEANxAofEwQADwAPKAD/AAT//wTNBQDV1gM2AxM2QyfoNvbh+Pr/9/////////////////////////////////3/+N+F11F4TiwNOwUIAAQABAQAAAUCBAQDAAUABAEABwcNCA4dNiL4LUvx+Lb/q/P///7///////////////////////////v/x81IwEE+KC0UKSQTEx8TIBoTERQTERMQDxMIEhMICxUYChcMKTNLNVpPub/0tfPy/////v//////////////////+/rv//j8zf9F//83Qf86//8jL/8k//8bG///I/8iFv//I/8kHP//J/8rI///M/9Rdv//mv/y/v//////////////////////9//t///s+//////////////////f//D///ce/yH//xv/G/r///v/9/////n/+////v///P/5/////////////////////////P//+//9///6//3///////v///8b/xvf0hb/yv8hGPbl9fnv8v3/8f//7fT/+f///v////////////////////////////////////////36/Mb//58S/w///woTCgIUGAXyA+D39Nn60vX6+/xP9k//+Enn9+j///X/9f////////////////////////////////3/9PBZ/T6xniMHmAMNBQACAQABBAAoBSjV3R0S3xL69A499Dw0PWDnZvDh8/f/+f/////////////////////////////8//7+7ppVkjVNGw0GDgQGAAAAAAAAAAAHAAAJCAAACAAHAwEqAQgraSNOYEX097P/tvX//////f////////////////////vb/+L7fSwmfCUkCgwKCQoEBAkECQkEBgkFCwsFBQsLBAoDBA8KERYMLTk/HCk+uaT2ftDx/v3/+v7//////////////////O7Z5YDKQf+tKK0iHa2yJrMiG7Ucsv8ODv+0GrQbErS6G7QZIbMlut0mXt1i3dhlXNix2P/09P///P///////////////9z11txt3P9B9/////z////8///////0//n///aH/5z//5nt/+////P/////////+f779v/7///5/////////////////////////f/4///8///7//L9/////+z//+f/5gz6/wYA/wBzcgRCXEHn6FL/Tvf/+uX99P////v////////////////////////////////////////4//r3//5L/yvw+yAEIQEFAgEAAgAAAAADAgVOVgjDU9L/3br9wfj9/Pz//P////////////////////////////////////WN/4r5/zhJTgdqJAAAGwAAAAEAAQAAAwELAAILBgAeBh66tzDgwO33++T/7v////////////////////////////////v/8bRorzFdSSESPgkEAQMBAwIBAAEAAQIBAgIEAgQCBQcHAwYQaHPjPN3b8Oj/5f////////////////////////////zg/976tUQ9tTM2Hh0OGBEKBQkDCAcDAwYFBgYFAwQDBQYFBQQGBgodWCfjFSTr9Zz/lvD//////////////////////+///LTgjlDASvryV/JQKfL1LfMkGfAY9fMKFvMW8/8KCv/wFfMUGvYe8PkVJvk1+fx9mfzy/P/+/v/////////////////////wyv/6d/pDJi4fJhT//xQZGhIdFw8OGQwYGA8OGAn//wkZDg4YHg0PGREZGQ4VGUv//0v/9v7///b//f//////////////////+vbr/5wmQGcYMxAgCgEJAwAMCQABCQEJCAEIAQAICAAACAAICAAJCAQIEBFIHnk+jbyR4fzZ+v///////////////////v/56vy/+uPMd/sg+csrCdEHAgQBAAIAAAAAAAAAAAAAAAIAAQAAAAAAAAAKPhjRNcR3y+3/3P/4////////////////////////9//S///j+v/O/9zLw9IM0AwQAgEAAgEAAAAAAAAAAAAAAAAAAgIFAUQELpzTne/U6vv/6v/////////////////////////////////////d/+zZ0/ES0xMJAQUAAAAAAAAAAAAAAAAAAQEAAQewAbA9g7v5ovv5/v3/+//////////////////////////////////////v/7r0828M8QUSCwQABgAAAAAAAAAAAAAAAAAABQEICQ20wD/6Pff6/f7/+P////////////////////////////////////+//vjDme5LhDkFAzAFAQEAAAEAAQEAAQIBBBABBx4POqclQbz8sO7p8Pf/+P////////////////////////////////7////z//Pv5/Pv5OpfRPIa7/8EBP//Ef8SD/8j//8jKv+k//+fn//4uvj0/fj18/T///f/9f/////0//T///Tz//X//+//8///JTQUPAwaGhEOGgkXFw4DFwH//wEXAwMXFwAXAwMXFgMDFwv//wvCPJB+8fH8wv39/f///f/////+///+/v/+///+/v88//z0O+AU3TYSChQCBwAJCAAACAAAAAAAAAAAAAAAAQAAAQAOAyMJEDa3MayC1dXi6P/z/////f/+////////////////6v7v4ea0vPtK++RLCe8C7i8EAQ0AAAAAAAAAAAAAAAAAAAABAgAJAgsuXyrxUfGm6P//////////////////////////////+P//8//t/P/f/+/d8vsP9QwyAAAAAAAAAAEAAAAAAAABAAABAABLAE4LS6L9O/ru///////////////////////////////////////+///v/tr4+rsMwwoOAQAAAAAAAAAAAAAAAAAAAAAAAwVGBHtAosf6qv/5/////////////////////////////////////////fja9Vjcyx8I0AYKAAAAAQABAAAAAAAAAAAAAAAABQIJBw6L3mbxxOf//fL///////////////////////////////////j//P5O/7JfJ40SIA0JAQQBAAAAAAAAAwIAAAAAAAEAGyJPDzshVHfxcP789fj/9//////////////////////////////////3+v//9/+zrv//qf8mHv8b//8CLP8o//8ODv//GP8YOv9t//9iYv/8eP/x+fz//P////////7///////////////3///39/f/6rGcRFgkQEQwGEQD//wAQAwMQEQQFEAL//wIRBgUTDwIKEQwtLRkqLVfh4czo4fj///j8///8/P///P76+v//+vX///Ws4a2sLdYO2E8RABEAGgACAAAAAAEAAAEAAAABAQABAAQBAgUVAxYJF0A4RNA+t+bl5Pnc+f/7///+/f/8///8+//1///2yOuS//vJ0v/W4Mw2K+AB6DkBAA0ANQAAAAEAAAAAAAAAAAAAAgEoADoma3jgdPjd7/z/4v/7///////////////////////49v/w///t+//s/+rX3fYI1gQIAQEAAgAAAQAAAAAAAAAAAAAAAgJaAN1Nncb/lP/8/f/////////////////////////////////////////s/+Tt+dcG3Q0RAAAAAAAAAAAAAAAAAAAAAAAAAQJxAXS01MH/t/////////////////////////////////////////////1Z/zzh4h0F4QUIAwIAAAAAAAAAAAAAAAABAAEAAwcMAwyHqzr/Qfb///n///////////////////////////////////r///9P/+RMEe8E6EMOAAYABwEAAAICAAIAAAcMAAwBECIgP9g8Q9r/1v3+8///9P/////////////////////////////6//j1///k///g4P//7v9HD///O/8eCf//K/8sIv8u//8hRf/e///b2///2//++f/////////////////////////////////8/////2gtSyEtLQQeBAohHAkKHgkhIQwMIQkqKg8PKgv//wsjDBMjIxs+IjI+PlX/0+zx//////7///7///////////ylpeG4pWj/TealPJMVCoADYwMDAwMDBwQIBgQGBAQHCAUJBQUJDQcUDhURKGTuKvBDwvbh4++2///5///8/f///f/9/f/8///72Pzw0/CR6f+c//OUZ/8LVQcBAAIBAAEAAAEAAQAAAQEAAgADAwArBDwddXXgY/bp6PD69P/4////////////////////////+v//+//z///2//bz+v0M/wgJAAAAAAAAAQAAAAEAAAEAAAAAAAEyAu06hOry6P/y8v//9P/////////////////////////////////////a/+L2/dMN2wgKAQEAAAAAAAAAAAAAAAAAAAAAAwXfBeXl293/4P////////////////////////////////////////////+Q/5Ha3CcHZwoRAQAAAQABAAAAAAAAAAAAAAAABAIJBw3W20r/Rvj///z/+v////////////////////////////////////+O/+SgZuoTWg8KAwcFAAEAAAEBAAIAAgYFBQcCDxknHzovipb/Y//3///////////////////////////////////////////b///o6P//2/84LP8n//8MJ/8Y//8FBf//Ff8iJ/9F//9ph///////////////////////////////////////////////ExUNRQb//wYWDQ4WFgkdEB8dHRokIyQkJCAgIi8gICwuM8IlT9HnLuc8PN/6PP/////+/////f///v/9/f///f////9F/OLePegh7HUkBjcLBQwFBgQABwATGAABFwEYIgMuARQlLhgeMB/GzRzoNK/o+dr37vf9////////////////////////7v/58PrJ8P/25/yQYv8kTxMIAhEAEgAAAAAAAAAAAAABAAIMEAQnA0sdPmT9Qv6z2ez/4//+///////////////////////////7///8///6//n7//8g+xUsAQQAAQAAAAAAAAAAAAEAAAAAAwFEAbNHgbT/fv/z+v/////////////////////////////////////////6//H6/OkS+w8VAQAAAwAAAAAAAAAAAAEAAQAAAwSrBcihtOL/wP/////////////////////////////////////////////v/8jw56URpBAaAwEAAQAAAAAAAAAAAAAAAAAACQUSBw/F30v/TvT///n///////////////////////////////////////+3//C+qPQJ9DoJAiIAKAQBAAUEAAMAAAUCNFAnHUI6M4wsXcD/t///8/v/+//////////////////////////////////////////s8f//6/9xP///aP8yMv8o//8PD///N/9TRP//RP+euv//////////+///////////////////////////////////0px05h///x/cMjHc3CfZL+rZ2e7e7f/e3v/g///g4P/h///h4f/g///g4P/////i///////////////////////////m/PP1ouJe4pEgGWoSHRIVKxbnFAnx4Awc4h7//yD/IDP//zL/ONL//9z/1v3/////////////////////////////////9f/68+/m2v/o2fiPc/4KcAgJCgICBAECAwIDBAQRFgUmBAAkKwAJLAnY3ij9IdT8/+P8//v////////////////////////////////3///n//fx9f0M9wsOAwMAAgAAAAAAAAAAAAAAAAAAAAFUAFoQJJD/J//O5fn/6f/9///////////////////////////////////3//Xy+vMR+gwLAQIABQAAAAAAAAAAAAIAAQAAAgNdAldXqJ/5jP/7+v/////////////////////////////////////////w/7D26nsX8w8QAQEABAQAAAAAAAAAAQABAAAABQBZARNZnUj/Rfj///f/9P/////////////////////////////////////m/+StmOczfxITBAUDAQEAAQIDAQIBBA0YBBQBDTaDC30xTJ3uoPPw+vz//P/////////////////////////////////////n///r5/8y//8VFf//Ov85DP//Kf8kEv//Nf9ONP//WP+cjf//nf/4/P/////////////////////////////////////////////////7///7+//8///8/P/9///9/f/9///9/f///f/4+P//+P///////////////////////////////////////////9X/zDn//yf/IyT//ypU/1X//1f2//b///P///////////////////////////////////////////////////////////P/1/88/+9wIfsgGBoYGhA8GgU9Rgb6Bgf68gn/CAz//w7/Dh3//yBQ/1n//9L+///////////////////////////////u///u///y//Po9fwE9wIoAwABAAABAQEBAAABAgEBAgECAwIGAwgQIjvyHvdtz/b+9P/9///////////////////////////////////y/+H1/ckL/AsEAAAAAgAAAAAAAAAAAAEAAAAAAAAxAVQKPof2hPz19v//+v////////////////////////////////////+u/6jhwo8RxQoKAwMAAQAAAAAAAAAAAAAAAAAAAQQOAQ5QqUj7M+j6+vj////////////////////////////////////////A//HKm+YO5zkbAAcACAIAAAEAAAAAAwoOAQkDHCxQHVEvMVTvc+zq6Ov/9f/////////////////////////////////////Y///U1P//6f9GPP8h//8MG/8a//8FBf//G/8fFv//Jf9FZf/0///y8v//8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////r///v/+/v///j/+P////////////////////////////////////////////////////////////////////////////rK/87//+T84Qv8/QoX/hr//xoY/xr//xoN/w3//w0T/xP//yFV/23//+j/6///////////////////////////////////8v/G//HO2/oO0wwCAgELCQENDgIADgAODwAAEAAGCAAlCisNMWFxYfhx3v7/4f/////////////////////////////////+///h/9nx/doM3wgPAQEAAQAAAAAAAAAAAAAAAAAAAAAFAg4sc0D2cvb3+fj//v////////////////////////////////////3h+m/Y2SwN2gkIAwMCAAAAAAAAAAABAAAAAAAAAQMIAw0JKjDwQ+33/vr/9f////////////////////////////////n/9v/m9+d2PdsN2jMWAAEABQMCAAAAAgIAAgQCBxEDDyYiNJwwMp/2l/Dy7PD/6P/////////////////////////////8//z4///////Zyv//3P87Kf8Z//8DF/8U//8JF/8n//8nJ///Mf+Ymv//l//w9f/////////////////////////////////////9GNWmGLX//7UotRYoKAcbEgYaHAcGGwP//wMWBgUWFgIWBQUWFwYJFhdDQyRrQ/P////////////////+/v///v/39//y9+EY2/28/+Ckt+8S73AQDGgDZwgDAQYAAQABAQABAAABAQABAAEBBgrbAtMHQ86c6v7I+v///v///v/9///////////////////x/f/1/PrZ9v/p9ulMJ/0DMwQGAQEAAQAAAAAAAAAAAAACAeUEDsz/Ev/N4Pr79P/+///////////////////////////////////7///9///n///q+P8G/7gGBdUA1QUAAAEAAUgAAWjdY//azPz//P/7+P///////////////////////////////////////5G9/73//8v8//v///7J/m7I15oFmQIEAgBJAABLiAn6Wv//9/H+9v///////v/////////////////////6//v//+eQ/6f/avTXftKzu9j/yBP1/gMB/QF8ewADbQQCAAcfACABDWz1evfv8PP78f/5/////v////////////////7////////45v+O//V0+f/S///Gxv//xf8UBf//B/8IAf//CP8OBv//Dv8/b//6///4+P//7//////////////////////////8/P/////////////x////////////////////////////////////////////////////////////////////////////////////////////////////+tT//+4O/wz//wn/DBD//w7/Dw7//xT///////////////7///////////////////////////////////////////3/9//e//nZ8/oY9wsJAwUCAwIDAwESAskPG5L2xSz//x34/+3/+d7/4//////////////////////////////////////7///5+/rG/9rw/cALxgUJAgAAAQAAAAF4AAC+fwAVAAAYDgXsDufs59v61fn///////////////////////////////////////3/+fnc+tjMz+4F6hADAAMADQAAAAAAAAAAAAABAAIABAUcBR3l1CdD00P7/46+/9X///n/+P/////////////////////9//3++//x+OzC2v8I+2wKAy4AQgUAAAAAAAAAAAEBAAEABgMEBQMOIhIgKihIk3y0mLnL8Or++//////////////////////////8/OvZ/9ny8dhp2dg8TdgP2P8HB//gCeAJA+DhCd8JC94N4eAJFeAi4PhQgfi8+P/X8f/9///////////////////////r/+v7gv//iv9ra///a/9ubv//bv9lZf//Zf////9R/xhRURNIGDJPQCPnSOH//+H1+v/19f////////////////////////+K///e/////8D//8kw/y3//yn/MCD//xod/xr//xIPHBMVDQgtDLAYisLmv+rZ/P///v////////////////////////////////v////W///Zvf8e//8lFv/EGcwMCMoIwgwMBQcCBQIEAAe2BBipxWTuWP/z+f//+f/////////////////////////////1///4///w/+b///D/+iH/+xi2GwW4wAECBAIFAgAAAAIABAosCPcmZ/f/7//////////////////////////////////////////////x/+3w+PcV9wgWDwMBAQAEAAAAAAAAAAIHAAcDDxf5Dfv48vv/+f//////////////////////////////////////////+//J/9Xt/+EI4wsOAQEBAAAAAAAAAAABAwAKAQADEgNRFFX48bX/zPr///7///////////////////////////////////////rM/NzR2MoF1A8WAQAAAAAAAgAACgcMAAcEGicXP1S9ISKJ0nL3REn0+oX/eNb///j/5v/////////////////////////////i///Gxv/+wfwnKv0k/v8AAP/5LvoxSf9e+f9NTv9P//9SSv9U//hxePjT+P/g4P/34vf5//f////9+/v9///////////9/6VTZihTUx8vEAs1LAgHLwT//wQlBQUiKAYGJQT//wQhBgYhIQIpBQgpKXb3sPW5/f//9//+/v///v/+/v///v/////x/6X/hf/8lfViIf8I/7kIBKcDBgQFAgIBAgECAgEBAgECAQABAB8AEDLuAPodtuz/nfzf9f/8///+/v/////9/v//////6//O///N///7//vz+v+5/zq3pjEApgACAAAAAAAAAAACAAIAAAE9AItBTp7+Svzo7ff/6v///////////////////////////////////9Nz/3r9/y06MQU9JwAAAAAAAAAAAAAAAAAAAAAAAQEaARxyomr3fv/2+f//+f////////////////////////////7r/+z/w4R5imV/PycULRoYAAEAAAAAAAAAAAAAAAAAAAAAAgAZADEzf3L/gPz7//3//v/////////////////////7////+vSf/K7XkXhrc2ZmRUQpIhQQBAYDFg4LAgQIAgUAAAEAAQAAAQIZB5Q0YKX5hfn9/vj//f////////////////////37/cz487GcnnCJdu5n24E4LYAeqnBaMEYoDwwGDRkWBAgDAQQFAgcDEyOpD5yRu8T2v/j69fT/8f///////////f30//f++uz//PrEnf9u/+524ft5+/t+oftm+/9KSv//Jv8eGf//J/8kEP//H/8fKv+v//+ysv/5x/n2//n//P///////////P/v///x7P////v///vn+/vuSf//YP////82/+c8MusXNhIzMxgLMwcrKwgHKwQtLQgHLQMdHQghHWz//2yEg8eEhP38///8/P///P/9/f///f////9g///B//uF/6b//0bpSAzq6AgG7ggWDAUFDAUGBAQEAwIDAgICAiUCCFL0BfosovT/pv/W+v//+v////////////////////////r/+/mh+k2kXBgMFwkLAwMDAwIDAQAAAQABAAAAAAAAAABmAAVfmzX6nvz28P7//P/////////////////////////////6//7//f83/Tc5GBQKFgsLAAAAAgECAAIAAQABAQAAAQAAAAAFAAQHRjPuTev5/fj/9f/////////////////////////////4///6//83/z8/FRYMGQwNAgIBAQEBAAAAAAAAAAAAAAAAAAAGAAUETFh3Qmvq7pT/kP////////////////////////////////////8//1VSICMWGBELAwcBAgEBAAAAAAAAAAAAAAAABwsVBhMRUVN2ZYp6hpb/i/////////////////////////////////////dX80pPJCESNyopBwgEBQIAAAAAAAAAAgUEAgUHPUBhLk8/VmmVXJyFmrD/ov/////////////////////////////8//z/8+FK6F9PPVAyNSwnBQgCNCQnAAAADgYXDhUUOUQ4U2F3S1Rga1+La4uWoZT/mv/////////////////////////////8/+v76NeH6IRfVGwxrXRlLjkiMSYhO1pZAAEAJjU8OlhFTmJXZ21dYHCLkp6xkIT/mv/////////////////////////////k/97r4f/s5uyMkOzsqOxzbOzRb8ZibdRr0f81Nf+/S79RXr/GZsZresbijuKZi+LQhND//9D/0M7//87/zv/////e/93//+/23v/h1f85//86OP//Of////82//84Nf/wNusxMfUXMRItLRUJLQb//wYjBg0jI4/53/vw+///+f/////8///7/P///P/////V///V///////////////////////////r/9nv8NcU1RASDwwTDRMPMChFW+Rt0/v/1//4/////////////////////////////////6c3/zP//ykf/x7//xn/Hir//xzIJRLTywcMERETBwYsCeQox+X61Pbu/P///v/////////////////////////////T/9H/tv3KreUqHPAMHA0TEAsEFAQdFwIBFwIJBgAEBgQHAgHNAQfV1Yz71fv////////////////////////////////////T//vV9//P/6bT11gH2wYHBAMABgAAAAAAAAEAAgAAAgIEBQkoCjcsq7D/ov/////////////////////////////////////6///5///p/+undd8VVggGAQAAAgAAAAEAEAYNBA0QBAoGSFyMRId5laT7s///////+//////////////////////////////////////////q5v//4v8gB///S/82AP//TP9YT/9m//9cXP//dP+nqf/8///+/f//////////////////////////////////////9v/8/P/////////////////////////////////////////////////9/f/////+/v/29v/2uuE85VlM5/mMhGfs6f+L/++R///69u3////+///5///t6P3////v/+/w//i4qe3/+fOv9LWw+vWnsbz3+fuT+3qU+fiLloL38+5/9pSP8uiKf47y4uiO6naS5ttqaGXl1bBynVNfmclIRkqWAwcDCgoKBw8GFwwJG9wXGhMf1vIc9ikY8fdvYCzy++WB1D5t4tMsIjDi1EIqOw4kOTMLDA0+LiUHLQkJJxYMEA0xDx4HKBgNIicWGhonIhoXFgsWFwoKBgYQDQ4OBgYHDgoAAAUICQgCBwQCAQEBAgEBBgkGBgMIDhMHEwkHGCkFBAkWMWcGYw0GazwGBQpmOCcHJAsGHwsFBQgfCgoDCgYDBgYFBQUHCQkFDAMFCRYGBAILEhIEEgQEFQoCAwYUCAgCBwICCAYGBwEFBgAFAAAFAAIAAAAAAQEEAwABAgcEBgQEBwkICAQHCQUJBAgKBg4DAgkFDAYCBQQBBwsBAgIGCAUBBQMBAwYDAgEDBQUDBgMCBQMJBwQGAgUJBQgIBAQEBAoEBgMFAgUFAgIKDQYCAQcHBgYGBQAFBgYGAAAGAAAGAAQMBAQJBAQJCQcEBAgPCDURCgiusToJCQOqAkGrAgQ/RUYBAQE4ARM7AQMNDBABAQMKAwkJAgMJCQkCBQgVCBsRCAg0NTEJCwRABC8+BAVAQzkEBQs8CS4+BgYdJSkHBQUWBQoUBwAJCQkHCQU5OyILCQtcCu5UEDT//+8RObD8s///qD7///+zQkH/Qvv/OxP57v8+Dwz4DNH4CwsyK8QJDAwpCSAhEx5scDgXOD2SNOGCPS/8/OI9OUP3RPb1Oyvy8flCJCHzGJ/rFAonNKUbCAgiCB0hUnHqY/Tke/L7/fJ67/7+///6//////////////////3/////+vX/9v//99j4+v7y0GT0V9z2YWHTw9tIfrjpf/fAnvH7/PSn9/3+/v/+/v7///////v/+vz/9q7n////u0rtTeHtTkvq7uBL6Pz////18/v//f///P/////5//////////////////////////z/////+vn/+f//+9L////2ybf/v///svD////H9P7//P///f/////6//////////3///////P/9///9tv////u2OP/zf//////////////////////////////////////////////////////////////////////////AAIAAgABAAAAAAAAAAAAAAAAAAIBAQICAxsjGwMEGBUdHRUWJQomCiUaMhQICBQCBQAGAAUAAAAAAAAADQ0NDQ0NJCokJCoqKjc5NyoxJyYwMCYmPCguKDwxPDcMDDcJCwYLBgsIGRkZGBgcgpCQkIKE1Mjv78jI8ez/7PHP//H///Hx/9v/2//r/+Gzs+Gjqp6TnqqeZnJmZnJyEhMSExITBgYLCwYGES45LhEKJR0tLR0oHhkeGR4gJygeHigcFxcXFxcXBQUFBQUFAAAAAAABAAMJCQMDDR04HQ0FJhE0NBElGBIVEhgVHhcCAhcDAQEBAQEBAAAAAAAAAAAAAAAAAQEBAQEBAwMYGAMVEA4ODxENEhkHBxgIEQEBARERAAAAAAAAAAAAAAAADg4ODQ0NKCgoJycnLy80NC80JCMkIiQkLiwjIywiMgYGBjIsBgYGBgYGFRkVGhcXaWpxcmtrrJ+soq6auKrf3qml6ozcjean3ZzBv5uSzoiViM6Zin+Kin9/V1RXVVlVDw8PEBAQBQUFBQUFBwYmJgYmFiIlIRURHBwXFx0dJRwcHCUsGBgYGBgYBwcHBwcHAAAAAAAAAgICAgICBAQZGQQUEBgiGRALFBIODhEKEwICAhMTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQcNBwEBCQUMDAULDQkFCg4KDhMAABQFAAAAAAADAAAAAAAACgoKCQkJHh4eHR0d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hnafdoufdmGLYYiLYWCIYIyIYFGMUZWMUVWVVYKVVWqCaoyCam+Mb5WMb4yVjKCVjNug29ig2//Y//3Y/+D94OX93nrkepzkd0WZRWSZQihiKEFjJRY/Fjk/Fg44Djs4DxE8ETs8Eik9KUc9LFBKUIJKU3qGe5yGfn+gf6yggYqwiqiwi4GpgaepgHandqKndX+if46if5SOlKGOlLWhtbihtae3p8C3wMC5wLy5wJ+8n7e8n7y3vcm4vLDJstDJsaTPpcjQpJ7Hn77HnYa9hqW8g3ajdYeic1eFV3CFVUxuTGhuSTlmOV5mNzZcN21eNUxrTm5tTl9uYYpwYpKLk82Mk+3N7vfO7//3//X4/+n16dr16bzZvMXZvKXEpcnEpY/Jj7DJkIqwirawio22jcS3jZXElc/FlYPPhMHPg4/Aj8LAj5nCmcPCmabDpcvDpdrL2ujL2v3o/vTo/ub05uP05aHioKbin2uka4qkakiJSHSKRkByQWlzQERoRm9rRkNuRWhwRU9oUYZqUoqGjKGIjaSjprmkp7O6tb68tq+/sMTAr67DrrrEraa5p7e6pZC2kZ+3j6KeorOeorizuMizuMDIwLjIubzIvMvIvLjLuL/LuMq/ytC/y9HQ0dPQ0svSy9nSy8HYwcbYv6nEqr/EqIy9jLm9ina4drG4dW+wb62vbmeuZqutZnWrc6CqdXShcpWgdZCXjbeVkc+6zdC40PbT9tvQ9/Te9Ofd9Nvo2/To28n0ydj0yczYzefYzLPntNXns7jVuOTVuMXkxezkxc/sz+jsz8Lowt3owsTcxNrcxMfax+Tax87kztzjzunc6eTc6fTl9Ozl9OTr5Orr5Krpqs3pqo/Nj7nNj3q5ebm5enG5cKG5cnajdZWieHCXbpCWcYuTipaRjaaapa6ZqL2wvMuvvsHNwM7Mw8jRxs7PyL3QvNDPvLnRuNLQuKHToMDSoLTAtMG/tMnBycnBybnJucjJyMvMy+DMy8DgwOHgwNHh0eni0dPp0+jp09np2Ofo2cbnxcnmxcHJwMXIwL3EvMLEvLbBtb/BtbO+s9u+srDasNnar6bYptvYppvbm+Tbm73kveTkvdTk0+Tk1N3l3ejk3ufo5/ro6Pb69vP69drz2u/z2ujv6Pbv6db21/L21uTz5PTz5Oz07Pb07Oj26Pf26N333fH33dvw2+/x2+Xv5e7v5d/u3/Pu3+fz5+vy5+zr7Pfr7Ov36uT36tDlz+Tk0L3kvdLkvb3SvcnSvafJqMrJqJrKm8jKm5XIlsfJlpvHm8nInLHJscvJss3Lzd7LztLe0uDe0tHh0ePh0dLj0uXj0tTl1Onl1MLpwt/pwcLfwtvfwsnbycnbycjJyMzJzeDn4Ojn4eLo4ujo4uro6efo6enn6Ojn6efo5+jo58noyefoycXnxejoxcPow+jowsDowOjowNzo3Ojo3Nro2ujo2t3o3Ono3ebp5enp5ubq5ejp5ubp5ejo5unp6Ono6fvq+/fp+/T49Pr39PD68Pr68Pf69//69/P/8///8/T/9f3/9fb99vr99vf69/f69/H38fb38fD28PX28O/17/n17/T59Pj59O347Pf47ff39/f39+b35uf35eXn5ebn5dTm1Obm1Mrmy/Lmy8zyzPLyzMryyvPyysjzyObzycrmyubmysznzOfmzN7n3ufn3+Hn4Obn4ePm4+bm5OXm5ebm5enm6ebm6eDm4OXm4Nzm3PDl3MnwyeXwyc3lzefl5+j06PT06Oj06PT06Oj06PX06Oj16PX16Oj16PX16Oj16PX16Oj16Or16Ojq6PXq6Oj16Pj16On46fj46en46e346ent6e3t6urt6u3t6urt6vjt6ur46vj46uv46/n46/j5+Pr5+Pr6+vv6+vr7+vv7+v/7///7//////////3//f3//fr9+v39+vf99/z99/b89v/89vX/9f//9fn/+f7/+fj++Pn++Pj5+Pj5+Pj4+Pf49+j36Pf36Of35/f35+f35/f35/P38/b38/P28/X28/P18/X18+f15/X15+f15/X15+f15/X15+f15/b15+f25/b25+f25/X25+b15vT15ub05vT05ub05vT05vD08PT08OX05fT05ef05/T09PT/9PX/9fX/9fX/9fX/9fX/9ev/6/X/9fj/+Pj/+O7/7u7/7u7/7vj/+Pn/+fn/+fr/+vv/+/v/+/////////3//f3//fz//P////////7//vn/+fj/+Pj/+Pf/9/f/9/f/9/f/9/b/9vX/9fX/9fX/9fX/9fb/9vb/9vX/9fT/9PT/9PT/9PT/9PT/9PT///////////////////////////////////z//Oj//PHo8bzo8dy83KC83MWgxZKgxcSSxIOSxL2DvXWDvct1y2p1y+lq6Vxq6fdc945c9/+O//mO///5///5//////////////////////////////////////////////////////7//+j+6LT+6Ly0vJm0vKCZoIqZoJKKknOKkoNzg2Jzg3VidVJidWpSai5SalwuXCUuXI4ljisljvkr+for+f/6///6//////////////////////////////////////////////////7//t7//rTetH3etJl9mUx9mYpMikdMinNHcztHc2I7Yj47YlI+UiU+Ui4lLhglLiUYJRAYJSsQKxcQK/oX+v8X+v////////////////////////////////////////////////////T//9703o303n2NfWGNfUxhTD9hTEc/RzA/RzswOyswOz4rPhorPiUaJRMaJRgTGAwTGBAMEAkMEBcJFxEJF/8R/+0R///t///t//////////////////////////////////////////T/9Nn/9I3ZjZ7ZjWGeYWueYT9rPzdrPzA3MCw3MCssKxcsKxoXGgcXGhMHEwIHEwwCDAACDAkACQQACREEERkEEe0Z7e4Z7f/u///u/////////////////////////////////////////9n/2en/2Z7pnqDpnmuga2+gazdvN0VvNyxFLB9FLBcfFw4fFwcOBwUOBwIFAgAFAgAAAAAAAAQABAcABBkHGRwHGe4c7vQc7v/0///0//////////////////////////////////////z//+n86d386aDdoKHdoG+hb3mhb0V5RT95RR8/Hx0/Hw4dDg0dDgUNBQQNBQAEAAAEAAAAAAEAAAcBBwYBBxwGHCUGHPQl9Mcl9P/H///H//////////////////////////////////z//Pz//N383eH83aHhoajhoXmoeYSoeT+EP0GEPx1BHShBHQ0oDQwoDQQMBAQMBAAEAAEEAAEBAQEBAQYBBgYBBiUGJSoGJccqx4cqx/+H//+H//////////////////////////////////z//Pn//OH54dz54ajcqLDcqISwhH+whEF/QUd/QShHKCJHKAwiDAoiDAQKBAMKBAEDAQADAQEAAQIAAQYCBgwCBioMKi4MKocuh4ouh/+K//+K//////////////////////////////////n/+ff/+dz33N733LDesMLesH/Cf3vCf0d7R0h7RyJIIhRIIgoUCgIUCgMCAwICAwACAAACAAIAAgUAAgwFDBIFDC4SLjASLoowin8wiv9///d////3///3//////////////////////7///f+9/L+997y3uPy3sLjwsXjwnvFe3LFe0hySDxySBQ8FA48FAIOAgEOAgIBAgEBAgABAAABAAUABQUABRIFEhAFEjAQMC8QMH8vf3kvf/d598l59//J///J//////////////////78/v38/vL98vf98uP34+b348XmxcnmxXLJcnXJcjx1PDZ1PA42Dhg2DgEYAQYYAQEGAQAGAQAAAAAAAAUABQQABRAEEBAEEC8QLzMQL3kzeW0zecltyattyf+r/+Kr///i//zi///8//z8/P3q/fjq/ff49+349+bt5tnt5snZybjZyXW4dWu4dTZrNjZrNhg2GBk2GAYZBgUZBgAFAAAFAAAAAAAAAAQABAQABBAEEBYEEDMWMzAWM20wbWMwbatjq6Jjq+Ki4tGi4vzR/OXR/Pzl/Orl6vjt+Prt+O367f/67dn/2e7/2bjuuMnuuGvJa2zJazZsNjdsNhk3GRE3GQURBQURBQAFAAAFAAAAAAAAAAQABAQABBYEFhQEFjAUMCsUMGMrY14rY6JeopReotGU0cKU0eXC5dzC5erc6u3c7frq+vXq+v/1//71/+7+7vL+7snyycjyyWzIbG7IbDduNzduNxE3ERE3EQURBQURBQAFAAEFAAABAAEBAAQBBAUBBBQFFBEFFCsRKycRK14nXkUnXpRFlIFFlMKBwr+Bwty/3M2/3O3N7erN6vXt9fzt9f78/v/8/vL/8vn/8sj5yM75yG7ObmzObjdsNy5sNxEuERYuEQUWBQsWBQELAQoLAQEKAQ0KAQUNBRMNBRETERITEScSJxgSJ0UYRTkYRYE5gVc5gb9Xv4FXv82BzbuBzeq76u277fzl/PLl/P/y//3y//n9+fH9+c7xzrPxzmyzbHezbC53LlB3LhZQFj5QFgs+Czo+Cwo6CkE6Cg1BDUZBDRNGE09GExJPEmBPEhhgGFdgGDlXOWhXOVdoV3xoV4F8gZB8gbuQu9KQu+3S7eXS5fL48v/48v3//f///fH/8fj/8bP4s/j4s3f4d/P4d1DzUPDzUD7wPu3wPjrtOu7tOkHuQfbuQUb2Rvr2Rk/6T/r6T2D6YPf6YFf3V/j3V2j4aPL4aHzyfPLyfJDykPHykNLx0vjx0uX45fj4////+P//////+P/4////+Pj4//z/+Pjz//H8+PPw/9zx+PDt/8Xc+O3u/8TF+O72/73E+Pb6/8u9+Pr6/+nL+Pr3//fp+Pf4///3+Pjy////+PLy////+PLx////+PH4AAAHCwIKBAcMCwYVCAcaGAYbCAgeGwcdCAkcIg8jDxUjIxUhEhEeHxMVCwoMDAoGBgMEAgEBAQEBAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAEBAAFGhUhHBAfHSwuIB4mKy84RDphPkBmYDpvRkiAd0B4QD58dztmOCthYStXJxpMSxs3DQ0iJQ0fBwYRDwcGAwMBAgMBAAAAAAAAAAAAAAAAAAEAAAAAAgMCAQIDCAsKDQ0RIygxNixAMj1IXlKtYYO/vID8iZj//6T/p6n//6rro5Ld25O/hXitrHebXEmDgkhbOzJMRy82Gg0fHw0bBQMRDgILAAAFAwACAAAAAAAAAAAAAAABBQgGBwkLEhYWFRUfSFWHeUjAdcfB0bjM0P/W2f/4/////f////f///f/7+T9/uP30cXq6sbXsYbJyIm5Z1O+vFSHPy18ey55GBN1bRZRCQtRTQs0BwM3LwI3BAU7PAZUERdYVhZXJjFjYzF2lNb//8//2d///+f/4/n///j//P////////////////3///3/9er//+j/6eL//+L/06f//6b/n53//5//nID//4D/dFb//13/XWb//2X/Yn3//33/enj//3v/fpT//47/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAEA////AAEB////AAEB////AAIB////AAYC////AAYG////AAUG////AAMF////AAMD////AAMD////AAAD////AAAA////AAAA////AAAA////xcCHwJeHwNqX2rKX2uuy68ay6/vG+/DG+//w///w//////////////////////////////////////////////////////////////v///n7+bz7+eu862y868ZsxmdsxqVnpXFnpcVxxYdxh5dYl2dYl7JnsnVnssZ1xo91xvCP8KmP8P+p//Sp///0///0//////////////////////////////////////////////////v/+/n/+7z5vD35vGw9bDY9bGc2Zz02Z3E9cUg9cYdIh1hIWGc1Z0E1Z3VBdUpBdY9Kj1pKj6laqYJaqfSC9MqC9P/K///K//////////////////////////////////////////////////n/+fP/+T3zPRfzPTYXNhIXNj0SPRcSPUgXSBwXSFgcWDUcNUEaQSIaQUoiSkAiSlpAWlNAWoJTgnVTgsp1yqV1yv+l//2l///9///9//////////////////////////////////////////P/8/T/8xf0Fxb0FxIWEgEWEhcBFwkBFxwJHBEJHDURNRoRGiITIhwTIkAcQCgcQFMoUzooU3U6dXU6daV1pY91pf2P/eyP/f/s///s//////////////////////////////////////////T/9PH/9BbxFhTxFgEUAQEUAQkBCQABCREAEQoAERoKGhMKExwOHBoOHCgaKB0aKDodOi4dOnUudXAudY9wj55wj+ye7Oqe7P/q///q//////////////////////////////////////////H/8YX/8RSFFBKFFAESAQISAQACAAACAAoACgYAChMGEw4GDhoKGgcKGh0HHQ8HHS4PLi4PLnAucG8ucJ5vnqVvnuql6t+l6v/f///f/////////////////////////////////////////4X/hbD/hRKwEiawEgImAgQmAgAEAAAEAAYABgQABg4EDgoECgcBBwcBBw8HDxYHDy4WLisWLm8rb2Irb6Vipahipd+o3+Ko3//i///i/////////////////////////////////////////7D/sLn/sCa5Jim5JgQpBAUpBAAFAAAFAAQABAAABAoACgEAAQcABwUABxYFFhUFFisVKy0VK2ItYmMtYqhjqKljqOKp4uKp4v/i//Hi///x///x//////////////////////////////7//7n+uYb+uSmGKSuGKQUrBQorBQAKAAEKAAABAAABAAEAAQAAAAUABQYABRUGFRYGFS0WLTIWLWMyY2IyY6liqbtiqeK74vW74vH18f718f/+///+//////////////////////////7//vT//ob0hm70hituKzVuKwo1Cgs1CgELAQELAQABAAABAAAAAAAAAAYABgQABhYEFhYEFjIWMjcWMmI3YmU3Yrtlu7tlu/W79fW79f71/vv1/v/7///7//////////////////////////T/9M//9G7PbnPPbjVzNThzNQs4CxU4CwEVAQEVAQABAAABAAAAAAAAAAQABAMABBYDFhgDFjcYNzkYN2U5ZXk5Zbt5u7J5u/Wy9eOy9fvj+/zj+//8//78///+//v+///7//r7///6/+j6/8/oz7joz3O4c2W4czhlODFlOBUxFRAxFQEQAQAQAQAAAAAAAAAAAAAAAAMAAwMAAxgDGBYDGDkWOTIWOXkyeX0yebJ9srJ9suOy4+Ky4/zi/P/i/P7//vr//vv6++r6+/rq+t/q+ujf6Mnf6LjJuJrJuGWaZU6aZTFOMSxOMRAsEA4sEAAOAAAOAAAAAAAAAAAAAAAAAAMAAwQAAxYEFhMEFjITMjQTMn00fYA0fbKAsqqAsuKq4uSq4v/k//bk//r2+vv2+ur76u776t/u39Lu38nSybrSyZq6mny6mk58TlV8TixVLCpVLA4qDhEqDgARAAMRAAADAAADAAAAAAAAAAQBBAQBBBMEExQEEzQUNDcUNIA3gIo3gKqKqtOKquTT5O3T5Pbt9vPt9vvz+/7z++7+7un+7tLp0tbp0rrWurLWunyyfHeyfFV3VVB3VSpQKiBQKhEgEQ4gEQMOAwMOAwADAAADAAAAAAEAAQQNBA4NBBQOFBkOFDcZNzAZN4owioEwitOB09iB0+3Y7f/Y7fP/8///8/7//vP//unz6cvz6dbL1sHL1rLBsonBsneJd1OJd1BTUDFTUCAxIBMxIA4TDgwTDgMMAwgMAwAIAA8IAAEPAQ0PDQ5IDjpIDhk6GUU6GTBFME1FMIFNgYpNgdiK2OCK2P/g///g//////7///P+8/D+88vwy9Pwy8HTwbnTwYm5iZa5iVOWU26WUzFuMWZuMRNmE19mEwxfDFFfDAhRCFtRCA9bD09bDw1PDUhPSDr2Ou32OkXtRe7tRU3uTfXuTYr1ivj1iuD44P344P/9//79//7+/v/+/vD/8P//8NP/0/j/07n4ufX4uZb1lvX1lm71bvL1bmbyZuryZl/qX/LqX1HyUfPyUVvzW/PzW0/zT/fzT0j3SPb3xdrA9u3uxeva9u71xfvr9vX4xf/79vj9xf//9v3+xf//9v7/xf//9v//xf//9v/4xf//9vj1xf//9vX1xf//9vXyxf//9vLqxfn/9uryxev59vLzxcbr9vPzxaXG9vP3BAQGBwUGAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMBAQMCBgcFCAsJCwsJBAQFDhENFRoiGhoiHhYgGhsjKCAqICEqKiErHxYoKhgeGBgeHhgdEAcUFAcQBQMLCAMFDQsTFAsOAgIDBQIDAAAAAAAAAAIAAAEAAAAAAAABAgMDBAQGDhARBwcLDBASIRooMURHOzlEREZPUkhXVlZrVUZlTk5ybkpvTD5yZjRULy5JSTE7KiU0MyUqFhAaGxAXFxEYEQwNBwQIBgMDAAAAAAAAAAEAAAAAAgMDAwQGCAsREw0RExcYHRwjLDY1NzhWTlprcF5/anCPmnzAg5PI0p32np76/KD/mIH//4D+bl/7+1+bTD2BfzxEJSEqLiMjHBVVUxdVDQlcXApRAgNSSwIvAggzLgZAEBVMPwtMKCJkVxpXL0NrYDmBVHeYnHy+n6nLxKDHw+Td0djY7vvt6fnu///49P/9///////+/7P//7XnnVnV2F60QjCZnDRld4T//3X/c3z//3v/cE///03/Tmb//2r/bHv//4H/hIb//4X/ian//7b/u9v//+D/4uD//+X/6ez//+f/8vb///r/+v////////v///3//+7//+3/473//7r/r4L//3v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AQAA////AQAA////AQAA////AQAA////AQkA////AQsJ////AQoL////AQ0K////AQ0N////AQ4N////AQ8O////AQYP////AQYG////AQEG////OjsTETcdR0wpKEo4UWxBQG5ZdZlla52PoJiTlZm/lYC3soClemabl1lOUVBBTF01VkIuKj0iODgeFi0ULiUVFygRLScTDyIPKTsTDzITMzITEjEWNy8YGDAYNDocFi4QMjcTFj0TQDIWDCMMJTMMCy0MERIVDw0RHzElICw4TW1cU2SDf6yenKvYuuLm6OL/3Mb//8njrFTP1F+HPSZpaicyEAwZHQ4QAgEIBgECAAAAAAAAAAAAAAAAAQACAAAAAAADAwADAAAGBQEJAQALCAAFAAAFBAABAQECAgEEAg8IBw0RGx3//yD/KkH//0b/XIv//5H/odv//9//6v///////+X//+T/2o///4f/cTb//zf/IBX//xb/CwX//wT/AgH//wH/AAD//wD/AQL//wT/BQb//wf/ChH//xL/Egz//wz/CgT//wT/Bgv//wv/DBf//xj///////////////////////////////////////////////////////////////////////////////////z///z//v//////////////////////////////////////////////////////////////Y25i////Y4du////Y6CH////Y5ig////Y4OY////Y3iD////Y3l4////Y1t5////Y1pb////Y0pa////Y0BK////Y1hA////Y1hY////Y1BY////Y1hQ////Y1pY////Y0pa////AAAAAAAAAAAAAAAKAAcNDwkiDBEmJA8/DQw+TBRgEhJcXxRLEQpGRAoXBAQODgQGAQEEBAECAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcKBQMGDx0WCBERH0goL1FVZZ9uW4vLpr7n4Lf/tZD//5Dog0Tb2ER1NBlaYBseDAQNDQMJAAAEBAADAAAEAQAAAAAAAAAAAAAAAAAAAAEAAAEAAAAAAQAAAAAAAAABAAEEAAAAAgMEAgACAgAEBQAGCgwODQsQEBkTHiQrNVo8NVJbYcxrddS64v/Iy//s/+ns7evH2HawsXZoYiJUSBwxDgkcGwkPBAMHBwMEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAwIEAwMEBAMFAwQFBQUHBQUGBwYIBgYJDAkNIi5MTzBFOUZQSD5PSmJdVFl4c7WJibajx+ewrejO58PT08SusG+doHFxUTpTVjs9KBkqKBciDwwZGw4QCwsODQoMDAgOBwMEBAMEAgEBAwMEBAMECQoKBAQFDA0OBwcLDxIVGRYjGxwvMx82IyVCNx9GYFhmYlVzVlxya1VuWXxpcoOZiqShoKOirc6pqs6x1bGuqaaKoXCDemdaVTxFQTk4LCcrLCgnGxAaGhAYCQgREgkHBwQIAgICAgEDAwEEBAMDBQUFBgcGCw0RFBgWICEsIzItMDVGPkFPSz5MQVJOXF9kPzs8Njc5Q0ZFR0dMWIthVYBmn6CFfZqUqbKgoLK0qYqwsY+SeFd/gFldPzVKSzY4IBsiIhsdFBIYEQ8QDQQQDgMNAwMPDQIDBAQHBAMIAwMMCwMEBgkKBg8KDRsMCxsVHiYXFiYXMCwfHisfNj0sIjkzZXSPn4SfhYyeoI6ok5ispJKvlaSws6awqraxsrbLtabHx6a+nX+1toCgeGScpGiUYl6PjV2NVkeHjUtsQ0FlXjxWOChSWy5lLThha0GBPjB6dCpyKSxwdjBnLkJkdFB6UFB6fVN/TU95cUdySGBwdWWPAQAAt7rBAQEAt8HIAQABt8jAAQAAt8DUAQAAt9TNAQAAt83AAQAAt8CxAQAAt7GxAQEAt7GQAQIBt5CFAQACt4WLAQAAt4ugAQEAt6CcAQABt5yMAQAAt4yTAQAAt5OaAQAAt5qd///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////6///7+v/9///+/v/9///9/v/+///9/f/////////////////9///+/f/////////////////////////////9/f/+///9/v/9///9/f/8/////P////sVFPsU/f8XGP8W/fwZGvwa/f0cHP0Z/P8hJP8y//9AQv9r//+DjP+Z/f+hpP+e//+Sjv9v//9TVf89//8uKf8i//4gIP0f/P4eHv4g//8dHP8a//8WFP8UFRX//xf/GBb//xf/Ghv//x7/HRn//xr/JDP//zD/Qmz//2v/jJn//5L/o5///6L/j3D//3X/VT3//0v/KSL//yr/ISD//yH/ICH//yL/HBv//x3/FRT//xX/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////LioNEC4UNDUXDycQKyERDh0OIyUSESQSJSgTGTAYLygXFicTKisVFCoVLS8XDRwKIR8MCx4MIzIQDzAWN0QcHEQiU1kuLVhMZYZZWoagjZmnqZrFmIW/wISEfnd8enJVbmBPRlQ1UEItL0QaPUAUDTAPAQIDAwIJAwcJBwYGBAMGBAMDAwIDAwIDAQEDAgEDAAACAgABAAAAAQAAAAABAAABAAACAAAAAAIBAQIEDBMUFRMoJEU+P0Z4a72ckbTPxere3+v/56f//6nummvh4muhUzOLjTdJHRQuMRccBAEPDgEECQ///w//DQz//wz/DAn//wn/Bgb//wb/BAf//wj/BwT//wT/AgL//wL/AgT//wT/AgL//wP/BQn//w//GSz//yn/Q33//4v/l9P//9T/4f///////+///+7/7qf//6r/k07//0r/OiT//yP/FQn//wn/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Y1NW////Y0hT////Y0tI////Y05L////Y0VO////Y0ZF////Y01G////Y0BN////Y1tA////Y2hb////Y3No////Y5Vz////Y5OV////Y4mT////Y4OJ////Y3uD////Y2F7////AAAAAAAAAAAAAAAAAAEAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAwIHBAQLCgQPBAYTGgpSCQ9VVxCWDAqZjwg1BQUwNQYbAwMVFQMHAQEFBAACAAAAAAAABAMGBQIFAwAGBgAGAAMFAwEDAgEEAQABAAACAQABAAAAAAAAAAAAAAAAAAAAAAAAAQEDAAABAAECAQACERgSDRIcKT03MTZhSZZ7dY/Np+Lo5t//45T//5PcgkTBxkVsNRlTVRkdDwkREgkIBgQIBQMFBwcLDAgLBgcICQcIBgUHCAYHBAQGBwUGAwMEBAIDAQECBAIDAQABAQABAAAAAAABAAEBBAMEAwQFBgcIDx0RGCgxNWRAOFpceM17h9S/4//NzP/w/9zx79fFx3GzsG5RWCU9PyYiEwoQEAoOCQgMDQkNIh8vLh4vHCAqJx4kGRcfHRYbERAVEg0VDgwUFQwOBwYJBQQEAwMECAYHBwgIBwcICgwMCgoMEBIRDA0WIzsqGigpP2NASGxQirtuWLCPyOmtrOzD6cW7vsmwsVWfnVODTDV8fDReLyZQUCZBJihAPicyPD1RUT1INzFCQTFCJyQ0NSQwHSMpKCMhFw8VFxAVCgkPDwkKBAUEBwcIBwgHCQoKCAgIDg0NDhgPFiIjJjUtJi0rRk5EOkdCWY9UW5aYq8GmqL7Au7DCv6ybnoWRkISJgmOHjmNsX1BoaFBbTkBZW0FWMCkvLCgpJyQoJiQhHhkiGxsRFQ4MDA4LCwkKCAgICgUKDAUNBQYUCwQDBAUFBgYJCgoNCwkVDhYaFRIXHyQlISEnPURFPDxSW5hvYo2NqcOqpMO6xJm8vJuojH+an4R+cVhiY1lQUEA/P0A1PTovMDIwU1FygFxzV0pwaUZfRTxecElhRUNeWD5ZPDtXWT1hO0ZeaFBrTTVpZTJuLDhmajx8PU19ektpSkxoak5tUVxvgm+QcoeRkYeZiKWZpq6+tL3Avr3LvKrIxauoq5inr5utknympnujdmmepG6fZmKZiVh4AAAApZmNAAAApY18AAAApXx9AAAApX2DAAAApYOIAAAApYiRAAAApZGoAAAApaiaAAAApZqgAAAApaCuAAAApa6zAAAApbPLAAAApcvWAAAApda7AAAApbu+AAAApb68AAAApby4///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+/v/+///////////9/f/9/////P/9///9/v/////////////////////////////////////////////+///////////9///8/f/9///6+v/7///7/P/8/f0YF/0Z/v8YF/8W/PwVFv8d//8fH/8n/f8rLP9C//9ZYP+A//+Rl/+Y//+bm/+W//+Lhf9x//5bV/5L/v83Mf8i//wYGfwf//8bG/8W/vgXFvgX+fkXGPoVGBv//xz/GBb//xf/Fx7//yH/Hyj//yj/LUP//0T/YID//3r/l5n//5n/nJf//5j/hnH//3r/WE3//1D/MyT//yz/HCL//yP/HBj//xr/Fxj//xj/GBX//xX/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////";
const freeContacts="ZVgmJ1k0Yew5OOw+7f8/P/85//88Of84//84Of9m//9kZP9M//xKSPw0/P80Mf85//85N/89//8+Rf9V//9TUP83/3s4NHY9dWc9QWw3bno4Nnc8ef8+O/8z//8xMP9G//9HSv9J//9MR/8///4+Pv49/v9AQP9T+v9ZV/9Y//9WVf9S//9RTf8w/9oxM90+22Y9OF8qX2wqJWYmCxMFAxACDQ4CAg0CEA4EBRIIGS0RESs6LXc/TIP/h0///1H7QSL7+yEgFhMUHSQNGh4HBhsLFx8KCRsGFwsFBg8ICg8HChgIDgoEBxAGDhMEAxAEEAsECRMIEyEIBx4IHx4ICiIJIh0JCRwEGiYGByYbMVApJU35V2H9/2n/YyT//ypOIgo7QRAPChEGCxgHDAgCAgkEBQYBBgwGAQEAAAAAAQEAAAEAAgcBAQgIDD4PEECQT/+jpf////z///3//jX//zVTKgpHRQkQAAEEAwICAwIAAAMABAUBAQUBBQQBAAEAAgAAAQAAAAAAAAAAAAAAAAAAAAAAAAEAAQEAAAEAAgMDAgIFBygKDzFsOv57if3/+////////1T//1EwQgslIgoGBwIEBQIBAAEAAAEAAQEAAAAAAAAAAAAAAAABAQAAAQkBAgsFEZMKCpIfov8qK////////////1z//1//SxX//xRcDgtKTAoQBgQIBwMFAgIEBAIDAwMEAgECAwAEAwAEAAAFBQADAAIDAgECAQABAQABAQIEAQADBgsNEg89G3lSQmn/kP///////////////zP//zUfIwkSFAkSBgIMDAIGAAQGBgQGBAAFBAAAAwMKBwEKAgAJDAAMAgUPDwUMCh4QDhoiK/8yOv///////////////////1v//1zbSg/X1Q8cCQcTEQgIBgUGBwcHBgYGBgYGBgYGBQUFBgMGBgMEAwMDAwMDAgECAQEBAQMBBgkeETsqL0D5RP/6/f/////////////////5/x/x9RskFRYeHxcTDgkLCwkKCAgICQkKCQIJCwMLBgYEBQcGCAoIBgkHDQsLCQsLDiIPEicXOv8mIf/+/////////////////9z//+D/1Bn//xooDgUXGAUEAgMCAQIBAwMCAgMJBAQJCAQIBQQJCAQIAgIJCAIIAQEICAEIBBoNChYbLPw0MPz//P////////////////n///n5+yH9/iggGw8VFQ8KCQcHBwcHBwgHBQgECAYFBAYEBQYJCgcKCAgJCgoTCw0UEgoSEBYTFhtDIf5KSv7//////////////////////////yj//ywsGAQaGQMQAgIMDAEKAgkKCwoKCQkKCgoLCQkNCwkLCAcMDQgJBwgICQoLCxsLCxvgMP/U2P////////////////////n///r//iP//x8gFwwZGQwOBwcMDAcMBwUMDQYHBQUGBgUKDg4sKQ0ZDhcZFhQVFRUWHBohHEsnIkQ3U/8/PP/////7/P/////////////////+/zT7+zNDIhg3NxgoFxUoJRMWDw4RDw0ODQ0ODQ0RDg4QFRMWFQ8YFw8XEhUfEwsdEOEiKuc60/9FPf/////////////////////////7/yT7/Sc2HRMtLRQjExMkIhEiEgshIQspCxErJw8oKxsuLhs5GBc2Nxg3Fxs5Ohw8IDU9PjdSO/9SWv9v/P92d/+E//+EhP+G//2Ehf5d+0dOTkZFOio7OyovJhYsLBYkEA8gIxAlEBQkIRIgDhAdIBMhExQhIxUvFh8vOig9Kjo/Pjo7Pv87Pv9Q//9WV/93//94eP9f//pcXPtT/DtSVTpULiVNSyRBISE9OiApGyMkJyUoJSUnLSwuOkV8dT9iQ0RkYUB0Skt7fk1/T2KEjmqYbn2djXKUfIeWk4eVhYeWk4d+hmB+e2B0UklnZEdeQDVVUjJZMipaWitYLS9aTipRJiZRWStVLi5ZSCI5JzM9SD5JQ0ZORT1JREBOTD9QRlZbaF17ZHiEd3aEeWKIhGKFYV2MilyLXWCPjmB6Yld8cEx7Szh6djV4NDd2bjBuMTJyejl6mIb//4j/h5n//6D/n57//5r+maL9/aL9oqj9/qv7qqr7+6r7pJD9/I/tj4bt8InthX/s7IDSeoHNzH+oe3qjpXymfH+mpn+mfnefoHerdmSrrWWuZGatqmTCY2nBx27IbXHGxnHFcIPFwH7qgY7r8Zb7l5n8/Jj7mJr7+5v+m4j9/Yn9iJT9/Zr/mp7//6H+np7+/Zr+mZn+/pf/ifZ6////if/2////if//////if//////if//////if/////+if////75if////nuif///+7Uif///9TViZL//9XQiYOS/9DZiY+D/9nbif+P/9vlif///+Xrif///+vrif///+v5ifz///n/ifz8////if/8////if//////if//////ien/////iXzp///////////////////8///////////////////////b///i4v/O///JyP/I//+go/9r//9mY/+V//+bnP+S//+NjP+C//+Vlf+D//+HiP/5///v8f////////////////////////////////////////////z///z//////////////////+H//9r/4Mn//97/zr///7//v2j//2v/YJn//47/nor//4r/h3///3//nYb//4b/jP///////v////////////////////////r///v//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9///97/4MD//8P/w////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////5Rn/2b//2T/Yyr//ykt/yzb2i25LDa5ujmNvI///5n+//3///7////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9//3///3//e3//+//7/r///3//e7//+7/7ZT/iCBcIA5bWQ4BWQEjIQAJIQkmJgoyCRAxNRIdNByGjCL9IWH8/Wvx/fL///X/9P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////I/8j//8L/x5H//4b/ij///zsr/yz9/yntKx3t7hwl7iX//yLrJCPr6SOKJSKNH3MSHxMNDA8CDAEBAAIIAgsICQwPDA8QEhIZERgaIR1IHUJcaE3xTvvy9Pz/8//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////G/4vHwIAnvyWFhCQ5Iwk4NwgoCAYnJQYJJAkXGAshCwkgIAkgCR0fIB4gH3Yfd/85djcSDzECMxgBAhwMAgwKCwwMDA0PEA4WDhEXGBMbGx1FSB/1Tvf7/Pn/+v////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+J/4KMfXIjcw0kIQsFIQYIBQQDBAIEBAMIBAYICQctCiYJCSUdISodHzB6L/94/305ehE3MQ8IMwYZHAcMBgkMDAoMDAwLDg0RDRERExQbFBocIB73Hfr0+vb/9vr///r/+f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+E/w9/cwwCcwINCwICCQAEBAEBAwABAgEFAAEFBwItAgMsJgQpAzorMUKAL33/cxIQFAoSDggFDgUEBAUBBgEJCwENCw0MDQ0NDQ0QEw4eEh4WGx78HhX89xYX9hv5+B0u+C7//zD/MvL//+7/7v/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////7//v/////+3///3D/dSH//yAO/w///w0B/wENCgAACgAAAAAAAAAAAAAAAAAAAAABAAABAQAAAQACAgECAgI3OQJ1AhN6EgMDEAIIBwIEBgQEBAQMBAwCAgwOAg4NDg8RDhENDhMPDg8dHg8QHhAUFhASFREUFRIPFA8jJg4HKgfv7Aj/CB///yJf/13//1/j/+L//97/4nv//3/o/+n//+r////////6//r///r////////////////u//H//+z////////8//z///z6//n///v/+/v///v/+TL//zAZ/xj//xn/GRj//xYS/xJxaw8aDgkZGQgKBwMICAICCAIAAAEAAgQBAAMCAQMAAAIAAgIAAAEBAAEAAAEAAQMAAQMDAQMAAQMDAQMQAgMCAwQCAgQEAgQDAwQEAwQMDQUGDQYOEAkTCAgSFAgXFBcQEBcQFhcQERgSERIPDxINEA0ODg0GDRMHCBMaEhEaHhBXERFZWRENWQ3e3Qx0DAt0dQwaeBvv7xz/HB///x78HyT9+ST/Iyr//yn/LHr//3j0eB308x0f+SD//yH7IRz8+xwc+x35+hwV+hX7+BIN+A0vKw0VDQgXFgkRFhEWFRAPFQ8PCg8GDgQIBQUDBQcDAwcKAwgCAggFCAgFBQgHBAYDAwYDBgYDAwcGAwYCAgYEAQMDAgMCAwMCAgQDAgMCBQ4NBg0ICA0JDg4JCQ4JDhEJCRERCxQNDRMZDBcKChcYFyAYGCEcGBwZGh0THyQTEyQqEyoNDSkgDSAUEx8ZFBsTERgSGB4REh4NHh8NCx8bDBwMDBwcDBsaHBoVGhsdHBoZHBcgIBclFx0lJxsZJRttbxoUcRMbHBMRGxQcHRIYEhIZGREZEhkYGRcXFxkSEBkPFyAODh8LIRgMDBgTGRoTExkSGhoTEhkHGhkHBxkKGBcKCRYTChQOCxMLExELChASCxMJCREPChILCQ8JDg0ICA0FDxAGBhAKBgoHBwoPBg4GFBkSFhcQERoSGBoRERsUIh4YGSAZGR8VFSAbHyIZHCUjJigkJCkfKi0fIjAoMDcoKDcuND4tLUEjP0gjI0kdTU8dHU9JHEckJUUlRUQmJkQ0JTEgIDAfMz0gID1BHjobGzovHjEdHjIsHSofICodKjUdHTU+HkAaG0QYPEAWFkNBGEMVGEchQ0UfH0ZMHUobHEo9HUAmKUIeQUUeHkVEHkQhIUUhQkQfIEMfREIfH0IdQSsdHCsqGygWFygWKSgXFigaJSEZFx4VHhwVFBwbFh0VFB0XGiITFCMgFCANDSAXDhgTGzkdO0IeHkIgQkIgIkMeP0AcHEAkQ1UlJVQpX2UvLmRkLWMtLWQxaHgzM3g7dXY4PHmHO4xGRYuxRatPT6yiTqBQUKBKpaFNTqPUTd5LSNw54Ms5OsxFzfJFRfL1R/ZLSvbzRvE5OvEz9/8xMP87//89Pf9H//9ISP/4SvlPTvj3TvdKSvfjSuNNT+KYUKBXVpxImq5GRq1JrplKSpmZSZhISJiMSY1KR4lFiHtFQnZoRWwuLWpoL2wuLGhkK2EqLGUoZWEoKGJAKUEmJT8kP0EkIz8sPzosKzhAKz8oKkE/JTkbSP9R//9OT///UP9OT/9P//9RUv9k//9maP9v//9pa/9r//9xa///b/+Af///f/+Bhv+T//+Jif+u//+2t///t/+tr///rv+qq//a///Z0///3v/S0f/k///t5P/3///4+P/2///19f/////////////////////////7///09f/z///y8v/p///l5f+l//+iof//pf+4uf+k//+gov+i//+kpP+X//+WnP//lf+Hhv//g/91cf//ef91d///c/9ua/9o//9oa///Zv5EQ/5E/v9ERv/7RPs+Pfv6PvpHSPtG+/9G/////////f/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8///////++////v/9/f//////jnlkd2BZZlY+Wzw3VTYuUy4wVzE2YDdCbkVafV6Bloa/scTjx+Xz1vX53/r74/v64/r44fj04fPu1ezkw+HBqbytXnM4c1E4UFYkVjIkNEwbTCIbLjMXMxoXJSYYJhcYKCUbJRgbLSggKBwgOS8qLyIqUTw7PCw7eldpWEFqv4XHhXTH58r0ytP0+ez/7Pj//vv/+////v7//v///f7//v//+/3+/f/++Pv9+/798vf5+Pz56/Dv8PjvyebJ5+vJr72ivb6iNE0oTUEoIC4YLiIYGB4SHhYSFRcQFxEQFhUSFRASGRYTFhITHhoXGhQXJx8gHxggOSovKiIvZj1aPjRax3TKdGfK9tb21tf2//n/+fn//////////////////////////v///////f7+/v/++v38/f788Pn0+fz0y+3R7fHSor6jvsWjJT8fPzYfFiARIBoREBUMFQ8MDxAMEAwMERAODwwOExEPEQ4PFhMLExALHhcQFwsQLSAmIBEmWDJAMitAymi7aE279tj22Mz2//n9+fn9//////3//////////////////////////v///////P7//v//9fz3/P/30/LZ8vTZpMWYxcuYHjUYNSkYDxkKGRQKCw4IDgkICwsICwgIDQwHCwgHDw0HDQcHCw8JDwgJDwsMCwkNJRAWEA4WPik6KRo6u0y6TEe69s3wzczw/fn3+ev4//37/fj7//////v/////////////////////////////////9//5///52fTb9Pbcl8uVy8+VFygTKCATCRMHEw8HBwgECAYEBwcDBwQDBgcDBwMDBwYDBgMDCAcDBwMDDAkFCQMFFg0UDQYUORk0GRc1ukapRkOp9M3nzbzn9+z37Oz3+/j7+Pj7//v++/v+//////7/////////////////////////+f/2///23PbY9vTYlc+Pz8qPEh8QHygQBg4DDgsDAwUBBQIBAgMBAwEBAgIBAgEBAwMCAwECAwMCAwICBQMDAwIDEwURBQQRNBYxFhUxqUKuQj6u573nvcHn9+z17Oz1+/j7+Pb7/vv++/v+//7//v7////////////////////8///89v/5//z52PTZ9PfZj8qcysqcDygOKCcOAwoDCgoDAAIAAgIAAQAAAQAAAQEAAQAAAQEBAQABAQECAQECAwEFAQIFEQMOAwYOMRQvFBEvrj6bPj2b57LnsrDn9ez47O34+/b89vn8/vv/+/3////////////////////9///9/P/8//38+fv2+/v22PfY9/rYm8qZysqZDigRJyoRAwoDCgwDAAIAAgIAAAAAAAAAAAAAAAAAAAAAAAAAAgEBAQABBQIEAgIEDgYPBgYPLxEtERItmjyUPDuU56/ir6ri+Oz27Oj2/Pn7+ff7//39/fz9//////3////+///+/f/9//79/P37/f379vvz+/rz2PrU+u/UmMqWyseWEisXKyQXAw0FDRIFAAIBAgQBAAAAAAAAAAAAAAAAAAAAAAAAAQABAAABBAEFAQEFDwYRBgcRLRMuEhQulDqIOjyH4afXp5vX9efw593w+/b49vL4/fv6+/n6//39/fr9/v/9//39/f78/v38+/34/fv48vrw+vfwx+/B7+zBlceQx8mQGCcyJ0AyBhMREykRAQUIBQ8IAQEEAQcEAAADAAQDAQAEAAMEAQEFAQQFBgIKAgYKEggVBwwVMBU4FR44hzt5O0N41Ja/loi+7tvf28ff9vDt8OLt+Pfv9+7v/Pn2+fT2/Pz1/Pb1+vzy/PXy9vrt+vHt7vXg9evgvuvG6trFjryFvLiFNURZFjA/DRQuCAwlBgcgBwYfCQciEgkqIBQ3PiNPeUNtuICR172w6NrE7+rQ8e/V8PHW7e/T5+zK1+W6u9SfgbV7kYBheF04YzUnSCQfPx4cPBwcPBwfQSAlSic4WjtTcFeAjIWzqLfWvtrmzejv1vDz2fT02fPx1fHsy+vgud3DoL+xYH9If3tIMVQaVD4bHiwMLBcMFxwIHAsIFRYGFgcGFhUFFQUFGBYFFgUFHhkIGQUIMR8hHwkhSzQ2NCQ3elJwUj5wtIbKhn7K3b7svtTs7eLw4vDx9vD38PP4+ff69/j6+fr++vr+9/n++f7+8vb89v786PH08fv0zOXi5vHit8XIxdvJR3o9eoI9GTsVOzAVCxUIFRIIBwoECgcEBAYBBgMBAwQABAEABAMBAwABBgQMBAEMHwcRBw0RMyEqIRMqbTp0OjB0zH7TfoTT7tbr19zs8+n46e/4+fT89Pn8+/r/+vz///v/+////v///////f7//v//9f39/f/95PPv8/vvzN7b3urbPYFGgYFHFC4SLzkSCBEFEQ4FAwYCBgQCAQMAAwEAAAEAAQAAAQAAAAAADAEMAQAMEQ0PDQwPKRIdEhEdcy9eLyFe1ITAhIHA7d7x3s3x+fD68PT6/Pr9+vv9//z//P3////////////////////8///8/f/4//v58Pz1/Pf13evi6/DiRoFFgYJFETgYODcYBQ0MDRUMAQQBBAsBAAEAAQAAAAAAAAAAAAAAAAAADAALAAALDwwPDAwPHRAcERAcUCFZISBZwYHOgW3O8c/4z9v4+vT79Pr7/fv/+/z///3//f///////////////////P/8///8+fv5+/z59vfv9/jv4/Hn8fPnRIJEgoJEFzcXNzYXDBQLFBQLAQsBCwoBAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAADwwDDAEDHBEgEQQgWSBWICVWz23PbWrP+Nz33Nv3+/r++vn+//z//P7//////////////////////////P/8///8+fz5/Pz57/jv+Pjw5/To9PXoRIJSgoFSFzYfNkMfCxQQFBsQAQoGCg4GAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAwEDAQADIAQeBAQeViVTJSNT0GrOamfO99v329v2/vn9+fj9//7//v7//////////////////////////P/8///8+fz9/Pz98Pj4+P346PXp9fXpUoBFgGxFH0MMQzcMEBsEGwoEBg4CDgQCAAYABgIAAAAAAAAAAAAAAAAAAAAAAAAAAwACAAECHgQJBAMJUyM/Iw0/zmbDZlPD9tv12831/fj9+Pf9//7+/v3+/////////////////////////P/+///+/fz6/P76+P3r/frr6PXV9ebVRGtFa2hFDDcNNjYNBAoECgoEAgQCBAMCAAIAAgEAAAABAAABAAABAAEBAQACAAECAgEEAQIECQMOAwUOPw08DRM8w1LFUlDF9czzzNPz/ff89/b8/v3+/f3+//79/v79//////3////+///+/v/+//7++v78/v386vnv+fzv1OXP5ezPRGc7Z1U7DjcQNy8QBAsFCw0FAgMCAwQCAQEBAQIBAQECAQECAQECAQICAgEEAQMEBQMHAwQGDgURBQcRPRQ9FBc9xU+/T1C/89Lp0s7p/PX39e33/v36/fj6/f77/vv7//3+/fv+/v/9//79/v78/v38/P34/fz47vvj+/fjzuq86t68O1VVVXJVETEjMUkiBg4MDh0MAgQGBAsGAgIEAgUEAgIFAgQFAwIGAgUGBAMIAwYIBwUOBQkOEwgcCBAbQBhOGCFOvU6ZTlyZ58rcyqbc9uvo6+Do+vfx9+rx+vr0+vL0/fr0+vT0/P34/fT4+/z1/Pf19/vt+/Tt4PXa9erauNu92tO9VXJqKFBKESU0CxAoCAohBwceCAcfDAkkEw0uIRQ/VCVYlll71Jye59i46uLJ7uvR7+/U8+/T8PPN5+/B0eWstc2MgnJucGFVgWBpYlRTX09Qemdsk4KPa25ynpyhmp2umq6umq6tiqCeorKXZm1WcWBZRlNAU0RARTw0QDo4QEEpOS4iMjAhQCkuR0JBTDVKgniAW1JhcW1xfXuBr6rIoKC/w7TatMzawsLXyN3dz8/VwdPFsrOzu7+7oryRrK6ASFNES0A+KCskLCgkFxkOGxcPDRYKEggIEQ8NEg4QPCgpGhcbV0pVTjpagHmAfHqDxqfqpabp7d//3/T/9fX/9P//3erq7vzux8u4yd22gq94rp13MjUwOTg0FhoTGhcTBggABwUABAQDBAADAwMCAwIDDwsNDQsOTS4/LSY9gHeAcmN676z5qan4//P/8/v/////////9v/5///5ueWr5/KtcJZukH9mLTIsMzIuCg4IDw0JAAEAAQAAAAAAAAAAAAAAAAAACgcJCAcKPSQ+JCM/eWd6b3CE+Kz3rKz3//7//vz//////////f/9///+rvav9vexY3xhe3xhKi8rLy8rCAwKBwkFAAAAAQEAAAAAAAAAAAAAAAAABgIGAgEFQx41GRkvgnSBdGWB7afhrq7n//z//O7//////////f/w//3vruyl7N2lWnlbiYBqMTU1MzQzCw8OExURAQUFBAYFAgIDAAUBAQEDAwQFCgcSCQoUNRs0FyAwfWJ6bG2F0aa2nJes/uPZ5s7c/f7t/uLp5v3O/efOnNea062Van9qgoBuQEJDJCMlJCkrNzo4Gh4fGyEcCREYGB0gDAsXCRsVJhk0GCYyOSg4KDY4gWl9U1JlnYuLjYmMwq6iu6yw18SgzKinp9KU0paUgJR9mYaDbn1td3RnNTI0REZJLjY3NjA6MDhBQDNIQD5FX09abmpogH51eXpugYN4cnZqYmthiKaSQkRBpq6lLSkpKyshFxgcMSAr9fj7Hx4aKh4lGhYcIyQsJx8eHhkfKR4b+vD23ZCzGhcmJxcXJhcmKRgpFxgnJhcXP0hHKhcoFxAlJRASgGjC+PD6EhInIRIjEhIl39LcEwcoKAYPHRAgKA4Pdk92Jw4PHA0eMhMcXj9fJBUNoqWtMRQkOislc1lfICYsPjlCKn00SJtKf8I23unVxPYlg+2J6vs3Pvo9+f8yNv//Nv85Tv9H//83oP+n//82Tf9T//84Mf81//83N///pv+XNv/9Ovs+N/3hOOIy5vnd51IwOWBDP0pEO0E2OC0rOUA6jZueQkIwNTc0wdDXNTo5S09EKSkgMjIoRjtJNikjLh0rKBwbLB0hHhopIyI1LR0hGhkdIRwcJR4mIBsfGxgfGhQVIhkbGRYPGA8WFQ8PFg8WFQ8PFQ8VFA4VDw4VFQ4PDg4PDw4DDwMQEAMPAwMQEAMDEAMQEQQFBAQFBQQNBQUNCwULDAsMDAsNDhIPDREMExEcEAwLDRENFhkoFRUhIBUlHSEhKyp9KaN8h63In/i7x/nw+f/v6v/7///7+v/////////////////////////////////////////////////////////////9/f/i///j8/9P//9YYP9D//9BOf//N/8sQP85/+o2NerzIf8iNfA77q82JaUlpy8vMTUoMRElKxYkEBAdFwsXExMgHBAbIyAiGBcXFxcXGBgYHhseFRYSIBgeEhAOEw4TEw4ODQsNDAsODA8MDBALDAsNDQoKDQoLCwoLCQEKCgEFCgQBAQUBBQABAgEKAQYAAQkEBQMDBQIEBAQEBAMWBBQIDhITElwREVAPNQkPDg43DzEMDTIpECUSESkeJR4iKCOgHyKWlyL1Jbr4+b3/+v/////////////////////////////////////////////////////////////////////////////////////////////////////////////q///q6v/z//zy7v3t7uSwpect6jUxKywOMRwRDxkPFhMMFBoUFxISDQ0MCQkTFAoJFQoVFQkUCgUVEQQKEgQQDwQMAgMKCQIZCiIMCxxZCmANDWhKDVgKCUEKPFYKClU6CjkDAzx8A5ADA4IpAyoBASgDH6IDBKIBhdAAANEB0+kAAO3sAOwLEfNQ8f9MMv/uO+8FCf/7DPw2Jf80/+Y0Heb7HPsgIPsc/FkbIDvTQ+rW1PK32KL//6KZ/57//57////////////////////////////////////////////////////////////////////////////////////////////////////////////9/P/9/f3i4/054jk4Mi9LMUobGUodFxkUGB4SHA4NDQ4MDwYMCgUJBQwICwcHINgGB8YYBhYDAgVoAmgEA1sbWsUcHMpYw/tQUvvcT91LUOTOP79lZb/7X/JAQv//Qv+Hh/86//9QSv+f//+Mkf/X///Y1v/a///j3///3v/d3f//3f//////7//a3//O///W1v/i///d5v//6v/u7v//8PlWS///Qv/l5v//zf+5tv/3tPipoff/95L//6n/qZj//5d8/03//4HD/7X//7v/tWz//2z4//v//+v/8P/////////////////////////////////////////////////////////////9//j9/fgx/TQ5VPRl//9TXfk6//8wIv/7JPsaGvMS98ATEbE1CDoTFjjLL/XYze8X8OkXC/P2DPdYT/Ws7eWrv97/rv/7/f///f/i6v//6v+wwv/r///r5v/////////////////////////////////////////////////////////////////////////////////////////6///6+f//+f//////////9f/////39/+P//+FlP//n/92ov9z//9fcf//cv+7yf9c//9Zc///c//6+v/2+P////////////z//f/////////////////////////////////////////////+///9/v9K//pL////9fvt+P//////+//w///38//B//+2y///r/ZCM/nx///v7//o///07f/29v/y9f//5//l1v//0f/5+///+//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////5///5+f/////////////////////u/P////n///P////////////////////////////////////////////////////////////////////////////////////////3//////////////j/+v/6+v/6///89///+P/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////y9f//8v/////////////////////////////////////////////////////////////////////////////////q/f///f/p6f//5f/4+f//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+v////////////f///v///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////L///X///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////3////8//z///3//////////////////+T///D////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////y//j//+9x/xHq9Ff/+v////////////+B/4D//3j/dv////z//P///////83//9GE/4f//4n/iv///////////////0X//0r////////////////7//v///v////////////////////////////////////////4///7//9Q/07//1L/Uf///////P////8L/wvx6wb/ERb//x7/Hv////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8c/xrz8xt/9G8NVX//Nf///////y3//yJmJxZzahX/FY///5v/kSr//ycP/w/JwRLRwdKFitX/1f////////b///xF+0BGUUX/Qf////f///////+D/3n//2bP/8r//8r/yv////////////9N/03//0r////////6//////9M/yVLTSAVTBb//xf/Fzn//0oHOe4IBeMN8+sHMuP/+fn///j/+f////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8s//8yGf+L//+Jjf//mP/39f//9P85MP//Nf8gIP//H/9YUf//Uv8vJv//Jv8hIf/e///X3f/////////0///18/9G//9GRv////////////////////99bv//Xv/Avf//vf////////////////9JSv////////////////////8kJP8h//8gIv//Iv9IT//c///m4P/l///l3v/2////+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////9h/0n//z//SYH//4L/h////////////////////P3//P////////////////////////////////////////////////////9y/3dCM1XzKfNZbvH/X///////////////+////P///////////////////////////////////////z3/Nx///xYV/xb//xhuFwRwZgJicGP76Gr/aNv//+pb/1z/+2z8/Pf///f/+v/////////////////////3//T//9v/z67/LzMVTTAmDRoYDRkODx0QERIBAhVGFSZpQg4sVyzi5SZDJixLe3Hwcuzw8/X/+v/////////////////////+///0zveu752YSmI6VEQ/IBkOGw0YHg8PHQ8PDw8ODxQPAhIeFQAjHgAnAR0nZ0z4Pe349Ov/+P/////////////////////+////6Pae9pN6fPo++ct6GGESGhMQDhIPDw8REA8ODg4ODQ8EDg4DBxEWDB4rWEzfKjXc5mb9h7T+/+X/wfr/////////////////+v/F//i0+/mn+f+AgP//b/8bEv//G/8WFv8S//8OFP8Y//8UFP//Hf8nJv//Nv9DbP/5jPm6yfn4tvj2//j//f/////////////4//n5///////7/////////////+L///v/9iz//yb///////n///////z/8//+/////P/////////////////////////////////7//////X//////+D///X37CL38yT/7f8WIvv/+v//+P//////7v//9P/////////////////////////////////////////////4//b6//9u/3bX4Vwl8CYeGzDPJ9D/89Eq8yr//yD/IVb//4//h/T///7//////////////////////////////////////7L5uWP3/xhgLhx8Uw8OTg4bKgwLKgvBwAcXCQkgEggSEhFVoDX0n/P0/v3/+/////////////////////////////zb/+n/sGFdVzZUHgwFGQMTDgQNBBMOCxAKEBALCA0MCAsHAwYSBwYMRS/WMsbz++///P///////////////////////////PTa9a/cS+7PVdQ1FqYfDxcJChIRChIXFBQTEA8XEBIPDAsVDxATERoVGiAxLEvI56b+g678/+b8//7/////////////////+P/7+P63+P7/8v+al/8q//8cHP//Iv8hIf8g//8VFf//IP8ZEv//HP8jH///Iv8yff2q///U9//+///+///////////////////+//73//////j///////////////////87/yf//yX///////b////////////////////////////////////////////////////////8//z+//////b///gr/yn//zD2//YmFuf/Hv//9/////////////////////////////////////////////////////////qa/5n8/1vwYA/t9ggH/wgtMAj7L/vr3Pr/3f///////8T//6L9//r///7//v////////////////////////////////v/+fSZ91ieYCISTw8KBwgGDQgICAj7CBD37gz4DRX4/w2tCyybrnf7iPn5/////f////////////////////////////////z67289+TZSJRgVHBESDQ8NCwwHAwcDCAQFAQEGAQIFAgIAAwcohU97d2z7/br/rfn///////////////////////////n+9bv7VkIqYDM3GhwYIxghFhQXFRYTExUUDxEICBILDxAHDxcLEhUFO05qd4CTbVzQlOP4//X9////////////////////9/HC9LXJS+E16/8gIP/WL9YkGtbaH9oeGNrWHtseHuIf1v8XF//kH+QkNOTlbul7Y/DX5f/i4v//+v//////////////////+//r7++h//////////////////////b//+/h/93//+j///////////////////////////////////////////////////////////////////////////v////1/w31/w7TDv/Tw/X/9P////////////////////////////////////////////////////////////////////+a/5H1/4AN/xILDBn/DP//7f////D///Bo/2v//33/gPj///r///////////////////////////////////////n//cT//4yJkwWQfQAAdAAJDwAAFAD//wDuAAju+AZpBhZpfzv7fPj5/f//+/////////////////////////////////3//FXATT26jBYFMi0WAQkEDQgEAwQDBAQDAwQEAgMCAgIDAgQOTi19N2X2/s7///////////////////////////////WZ/6/9avPIS7g7LZMos04yHTUsGicSEicnEiYSFCkTJSUTFCwRSE8lO2lxOnB/vKj7etj2/uv////////////////////68f+a//eY7P+W//+il/9S//9CQf85//8tLf//OP84Kv//OP86Q/9K//9XYv9p//+Bgf//kP/h9f/////////////////////////////w//////////////////////////94/3f//4D/gP///////////////////////////////////////////////////////////////////////////////yv//y7///9wgP//h////////////////////////////////////////////////////////////////+7///gg/x3//xEuFQ4hMRj/Mf////////////////b//+//8vz///3//f/////////////////////////////////////y/5Px81UL8QoVCQMOBgMLFwEBGQL//wT/Bgb//wYc/xj/3En86Pv9/f///////////////////////////////////////3ZK/kKQTx8GKwgOAwQDBAQDAwMDAwMCAwMCAwQCAwocBw4UVEmoSJ37/9r+//7///////////////////////3///a8/8L/cdVYUzsuKTUrKCoSDyAfDh4ODh4aDRcNDBYVDRYSEhYWERcdSzhdPU2U1KDv2u/+//3/+//////////////+///75/re8OWvzv9W//9BQ/87//8sLP//Nv80NP8o//8cHP//Jf8lG///Jf8mNf9X//9vb///oP/v/P//////////////////////////8//M///////////////////3//P///b/9vf///H///////////////////////////////////////////////////////////////////////////////8//zf2+0H/+v/5+fb/9v/////////////////////////////////////////////////////////////1//j///z/+37//2k7dAY0QBv/Hv//+f//+P/////g/+D///P///////v//f////////////////////////////////////f293z5/UBdRghjUgEGAgIGFgECIgb//wgI/wj//wU+/z7r5Xz87fn//f7/+//////////////////////////////+////+NJJ9kJ3USMROwgIAwQDAwQDAgQCBAQCAwYEAwUDBg1LBwwqfT78SLj6++7/7P/////////////////////////////9/fb8tUA4ujw7GRwaHh0YFBgYExYSERUYERgSERUMFBQLDRUXFxkaYFSCRGi17bL/uOz///////////////////////3/++Lr2YLjQe057fUtKvUp9fYfKvYp9v8bG//tJu0nGu3zJ/MkGfPyJvIpLPLlO+Vdj+X3ovfo/vf////////////////9/+/y0e9x7+1a///////////////////u//X///T/9SP//yv///////////////n/9/////v////9///////////////////////////////////////////////////7/wn4+hgpGP8oP/r/P////P//////+v//9P//+v////////////////////////////////////////j//t///9Ip/yX//xob/xkGHC78H/r5+/n/+eL//98+/zz//1r/VOH///j/9v//////////////////////////////////+/rb+YjkyEANxAofEwQADwAPKAD/AAT//wTNBQDV1gM2AxM2QyfoNvbh+Pr/9/////////////////////////////////3/+N+F11F4TiwNOwUIAAQABAQAAAUCBAQDAAUABAUABwsRCBIdNiT4Lkvx+LL/p/P///7///////////////////////////v/x81IwEE+KC0UKSQTEx8TIBoTERQTERMQDxMNEhMNDxUTDhIQKyxLL1pOtb/0sfPy/////v//////////////////+/rv//j8zf9F//83Qf86//8jL/8k//8bG///I/8iFv//I/8kHP//J/8jHf//Kv9Rdv//mv/y/v//////////////////////9//t///s+//////////////////f//D///ce/yH//xv/G/r///v/9/////n/+////v///P/5/////////////////////////P//+//9///6//3///////v///8b/xvf0hb/yv8hGPbl9fnv8v3/8f//7fT/+f///v////////////////////////////////////////36/Mb//58S/w///woTCgIUGAXyA+D39Nn60vX6+/xP9k//+Enn9+j///X/9f////////////////////////////////3/9PBa/T+xniQImAQNBQECAgABBAAoBSjV3R0S3xL69A499Dw0PWDnZvDh8/f/+f/////////////////////////////8//7+7pxXlDhPHhEJEgcJAwQAAwMAAAQHAwAJCAAACAAHAwEqAQcraR9KYEL096//svX//////f////////////////////vb/+L7gjIsgSsqEBIQDw8KCQ4KDg4KCg0FDg4FBQ4OBAwDBBAGEhYIJzdFFzA5tab2gcjx/vv/+P7//////////////////O7Z5YPLRv+tLK0nIq2yKrMmH7Ufsv8REf+0HLQdFbS6HrQbIbMlut0mWt1p3dhrZNim2P/w8P//+v///////////////9z10dxv3P9G9/////z////8///////0//n///aH/5z//5nt/+////P/////////+f779v/7///5/////////////////////////f/4///8///7//L9/////+z//+f/5gz6/wYA/wBzcgRCXEHn6FL/Tvf/+uX99P////v////////////////////////////////////////4//r3//5L/yvw+yAEIQEFAgEAAgAAAAADAgVOVgjDU9L/3br9wfj9/Pz//P////////////////////////////////////WN/4r5/zhJTgdqJAAAGwAAAAEAAQAAAwELAAILBgAdBh26tyzgwO33++T/7v////////////////////////////////v/8axipypWRBsMOwUBAAECAQMCAAEAAQEAAQECAQIAAgIDAAMNXGbjMt3b8Oj/5f////////////////////////////za/9b6rz03sC0wGRgJEwwFAgYEBAQEAwMCAwICAQEBAgMCAwEDAwYZViTgEiLp9Jz/lvD//////////////////////+///K/ahkq5QvryTvJHIvL1JPMbEfAQ9fMFDvMO8/8FBf/wDfMNE/YX8PkQHvkt+fx6lfzy/P/+/v/////////////////////wxP/6a/o5Ji4fJhT//xQZGhIdFw8OGQ0YGA8OGAv//wsZDg4YHg0PGREZGQ4VGUv//0v/9v7///b//f//////////////////+vbr/5wmQGcbMxMgCgQJBgQMCQMECQQMCwQKBAMKCQICCQIJCAEKCAUIEBFIHnk+jbyR4fzZ+v///////////////////v/56vy/+uPMd/sl+c8vD9EOCQsHBgkHBgYFBQYFBgYFBAcEBgUEAwQDAwMMPhjRNcR3y+3/3P/4////////////////////////9//S///j+v/T/+LRw9IW0BUZDAsJDAsJCQoJCQkICAgIBwgHCAgLCEoJLpzTne/U6vv/6v/////////////////////////////////////j/+zd0/Ed0x4TDBEMCwwMCwwMCwsLCwsLCgsJCQ+3CbhEhL35ovv5/v3/+//////////////////////////////////////v/7z083oZ8RQfGBQAEwANDgAODQ0NDQ0bDBkMDxcbEx29wUD6P/f6/f7/+P////////////////////////////////////+//vjDn/JQjUIQDzoOEA8AAA8QDgEQDwIbBBAaGh4gOq4tRL79t/Pu8Pf/+P////////////////////////////////7////z//Pv5/Pv5OpfRPIV7/8ODv//Ev8SD/8j//8jKv+s//+lpf/4wfj5/fj18/T///f/9f/////0//T///Tz//X//+//8///JTQWPA8aGhIOGgoXFw4DFwH//wEXAwMXFwAXAwMXFgMDFwv//wvCPJB+8fH8wv39/f///f/////+///+/v/+///+/v88//z0O+AY3TsWDRgFCAEJCQICCQIBAAEAAQEBAAAAAQEAAQAOAyMJEDa3MayC1dXi6P/z/////f/+////////////////6v7v4ea0vPtR++RTD+8H7jYJBhMFBAQEAwQEAwMDAgICAQEBAgAJAgsuXyrxUfGm6P//////////////////////////////+P//8//t/P/f/+/d8vsZ9RY8CAgHCAgHBgYFBgAGAwADAAAEAQBLAE4LS6L9O/ru///////////////////////////////////////+///v/tr4+rsXwyUaCxcWCRQJCBEAEgAAAAAAAAAAAwVGBHtAosf6qv/5/////////////////////////////////////////fja9XPcyz0l0CMmGBgXGg0ZEgoACwoAAAYABgYABQMJBw6L3mbxxOf//fL///////////////////////////////////z//P5r/8x6R60iQB0oHxMPGw0NCgoKCAYFBwcGBQQEGyJPDzshVHfxcP789fj/9//////////////////////////////////8+v//9//Iyv//v/8uI/8g//8LLP8o//8PD///G/8aOv9t//9iYv/8eP/x+fz//P////////7///////////////3///39/f/6rGcRFgkQEQwGEQD//wAQAwMQEQQFEAL//wIRBgUTDwIKEQwtLRkqLVfh4czo4fj///j8///8/P///P76+v//+vX///Ws4a2sLdYR2E8VABEAGgECAAAAAAEAAAEAAAABAQABAAQBAgUVAxYJF0A4RNA+t+bl5Pnc+f/7///+/f/8///8+//1///2yOuS//vJ0v/W4Mw2K+AF6D0EAQ4BNwACAAEAAAAAAAAAAAAAAgEoADoma3jgdPjd7/z/4v/7///////////////////////49v/w///t+//s/+rX3fYI1gQNBQEAAgAAAQAAAAAAAAAAAAAAAgJaAN1Nncb/lP/8/f/////////////////////////////////////////s/+Tt+dcG3Q0RAAAAAAAAAAAAAAAAAAAAAAAAAQJxAXS01MH/t/////////////////////////////////////////////1q/0zh4ikR4RAIAwsIAAQAAAIAAwIAAAABAAEAAwcMAwyHqzr/Qfb///n///////////////////////////////////r///9f/+RcHe8P6EMcBw0GDgcHAwMDAQIAAAcMAAwBECIgP9g8Q9r/1v3+8///9P/////////////////////////////6//j1///k///g4P//7v9KFf//O/8eCf//K/8sIv8u//8hRf/e///b2///2//++f/////////////////////////////////8/////2gtSyEtLQQeBAohHAkKHgkhIQwMIQkqKg8PKgv//wsjDBMjIxs+IjI+PlX/0+zx//////7///7///////////ylpeG4pWj/TealPJMVCoADYwMDAwMDBwQIBgQGBAQHCAUJBQUJDQcUDhURKGTuKvBDwvbh4++2///5///8/f///f/9/f/8///72Pzw0/CR6f+c//OUZ/8LVQcBAAIBAAEAAAEAAQAAAQEAAgADAwArBDwddXXgY/bp6PD69P/4////////////////////////+v//+//z///2//bz+v0M/wgJAAAAAAAAAQAAAAEAAAEAAAAAAAEyAu06hOry6P/y8v//9P/////////////////////////////////////a/+L2/dMN2wgKAQEAAAAAAAAAAAAAAAAAAAAAAwXfBeXl293/4P////////////////////////////////////////////+Q/5Ha3CcHZwoRAQAAAQABAAAAAAAAAAAAAAAABAIJBw3W20r/Rvj///z/+v////////////////////////////////////+O/+SgZuoTWg8KAwcFAAEAAAEBAAIAAgYFBQcCDxknHzovipb/Y//3///////////////////////////////////////////b///o6P//2/84LP8n//8MJ/8Y//8FBf//Ff8iJ/9F//9ph///////////////////////////////////////////////ExUNRQb//wYWDQ4WFgkdEB8dHRokIyQkJCAgIi8gICwuM8IlT9HnLuc8PN/6PP/////+/////f///v/9/f///f////9F/OLePegh7HUkBjcLBQwFBgQABwATGAABFwEYIgMuARQlLhgeMB/GzRzoNK/o+dr37vf9////////////////////////7v/58PrJ8P/25/yQYv8kTxMIAhEAEgAAAAAAAAAAAAABAAIMEAQnA0sdPmT9Qv6z2ez/4//+///////////////////////////7///8///6//n7//8g+xUsAQQAAQAAAAAAAAAAAAEAAAAAAwFEAbNHgbT/fv/z+v/////////////////////////////////////////6//H6/OkS+w8VAQAAAwAAAAAAAAAAAAEAAQAAAwSrBcihtOL/wP/////////////////////////////////////////////v/8jw56URpBAaAwEAAQAAAAAAAAAAAAAAAAAACQUSBw/F30v/TvT///n///////////////////////////////////////+3//C+qPQJ9DoJAiIAKAQBAAUEAAMAAAUCNFAnHUI6M4wsXcD/t///8/v/+//////////////////////////////////////////s8f//6/9xP///aP8yMv8o//8PD///N/9TRP//RP+euv//////////+///////////////////////////////////0px05h///x/cMjHc3CfZL+rZ2e7e7f/e3v/g///g4P/h///h4f/g///g4P/////i///////////////////////////m/PP1ouJe4pEgGWoSHRIVKxbnFAnx4Awc4h7//yD/IDP//zL/ONL//9z/1v3/////////////////////////////////9f/68+/m2v/o2fiPc/4KcAgJCgICBAECAwIDBAQRFgUmBAAkKwAJLAnY3ij9IdT8/+P8//v////////////////////////////////3///n//fx9f0M9wsOAwMAAgAAAAAAAAAAAAAAAAAAAAFUAFoQJJD/J//O5fn/6f/9///////////////////////////////////3//Xy+vMR+gwLAQIABQAAAAAAAAAAAAIAAQAAAgNdAldXqJ/5jP/7+v/////////////////////////////////////////w/7D26nsX8w8QAQEABAQAAAAAAAAAAQABAAAABQBZARNZnUj/Rfj///f/9P/////////////////////////////////////m/+StmOczfxITBAUDAQEAAQIDAQIBBA0YBBQBDTaDC30xTJ3uoPPw+vz//P/////////////////////////////////////n///r5/8y//8VFf//Ov85DP//Kf8kEv//Nf9ONP//WP+cjf//nf/4/P/////////////////////////////////////////////////7///7+//8///8/P/9///9/f/9///9/f///f/4+P//+P///////////////////////////////////////////9X/zDn//yf/IyT//ypU/1X//1f2//b///P///////////////////////////////////////////////////////////P/1/88/+9wIfsgGBoYGhA8GgU9Rgb6Bgf68gn/CAz//w7/Dh3//yBQ/1n//9L+///////////////////////////////u///u///y//Po9fwE9wIoAwABAAABAQEBAAABAgEBAgECAwIGAwgQIjvyHvdtz/b+9P/9///////////////////////////////////y/+H1/ckL/AsEAAAAAgAAAAAAAAAAAAEAAAAAAAAxAVQKPof2hPz19v//+v////////////////////////////////////+u/6jhwo8RxQoKAwMAAQAAAAAAAAAAAAAAAAAAAQQOAQ5QqUj7M+j6+vj////////////////////////////////////////A//HKm+YO5zkbAAcACAIAAAEAAAAAAwoOAQkDHCxQHVEvMVTvc+zq6Ov/9f/////////////////////////////////////Y///U1P//6f9GPP8h//8MG/8a//8FBf//G/8fFv//Jf9FZf/0///y8v//8/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////r///v/+/v///j/+P////////////////////////////////////////////////////////////////////////////rK/87//+T84Qv8/QoX/hr//xoY/xr//xoN/w3//w0T/xP//yFV/23//+j/6///////////////////////////////////8v/G//HO2/oO0wwCAgELCQENDgIADgAODwAAEAAGCAAlCisNMWFxYfhx3v7/4f/////////////////////////////////+///h/9nx/doM3wgPAQEAAQAAAAAAAAAAAAAAAAAAAAAFAg4sc0D2cvb3+fj//v////////////////////////////////////3h+m/Y2SwN2gkIAwMCAAAAAAAAAAABAAAAAAAAAQMIAw0JKjDwQ+33/vr/9f////////////////////////////////n/9v/m9+d2PdsN2jMWAAEABQMCAAAAAgIAAAQABxEACSYiNJwwMp/2l/Dy7PD/6P/////////////////////////////8//z4///////Zyv//3P87Kf8Z//8DF/8U//8JF/8n//8nJ///Mf+Ymv//l//w9f/////////////////////////////////////9GNWmGLX//7UotRYoKAcbEgYaHAcGGwP//wMWBgUWFgIWBQUWFwYJFhdDQyRrQ/P////////////////+/v///v/39//y9+EY2/28/+Ckt+8S73AQDGgDZwgDAQYAAQABAQABAAQBAQQBBAUBBgzdAtUHQ86c6v7I+v///v///v/9///////////////////x/f/1/PrZ9v/p9ulMJ/0DMwQGAQEAAQAAAAAHAAgHBwcICOUKE9H/Fv/Q4Pr79P/+///////////////////////////////////7///9///n///q+P8G/8QGBdUA1RAAAAwLDFQLC3Ldbv/a0/z//P/7+P///////////////////////////////////////5G9/73//8v8//v///7V/nrU15oRmQ4QDQxUDAxXkhT6Zf//9/H+9v///////v/////////////////////6//v//+eQ/6f/avTXftKzu+H/zRn7/hEB/QGJewADbQQQDgcfDiAPGmz1evfv8PP78f/5/////v////////////////7////////45v+O//V0+f/S///Jyf//yv8aEP//Ff8IAf//CP8OBv//Dv8/b//6///4+P//7//////////////////////////8/P/////////////x////////////////////////////////////////////////////////////////////////////////////////////////////+tT//+4O/wz//wn/DBD//w7/Dw7//xT///////////////7///////////////////////////////////////////3/9//e//nZ8/oY9wsJAwUCAwIDAwESAskPG5L2xSz//x34/+3/+d7/4//////////////////////////////////////7///5+/rG/9rw/cALxgUJAgAAAQAAAAF4AAC+fwAVAAAYDgXsDufs59v61fn///////////////////////////////////////3/+fnc+tjMz+4F6hADAAMADQAAAAAAAAAAAAABAAIABAUcBR3l1Cc90zz7/4W+/9X///n/+P/////////////////////9//3++//x+OzC2v8I+2wKAy4AQgUAAAAAAAAAAAAAAAAABAABAwAOIg0bKiJCjHa0krnL8Or++//////////////////////////8/OvZ/9ny8dhp2dg8TdgK2P8EBP/gBeAEAeDhA98EBt4I4eAFDuAb4PhKfPi8+P/X8f/9///////////////////////r/+v7gv//iv9ra///a/9ubv//bv9lZf//Zf////9R/xhRURNIGDJPQCPnSOH//+H1+v/19f////////////////////////+K///e/////8D//8kw/y3//yn/MCD//xod/xr//xIPHBMVDQgtDLAYisLmv+rZ/P///v////////////////////////////////v////W///Zvf8e//8lFv/EGcwMCMoIwgwMBQcCBQIEAAe2BBipxWTuWP/z+f//+f/////////////////////////////1///4///w/+b///D/+iH/+xi2GwW4wAECBAIFAgAAAAIABAosCPcmZ/f/7//////////////////////////////////////////////x/+3w+PcV9wgWDwMBAQAEAAAAAAAAAAIHAAcDDxf5Dfv48vv/+f//////////////////////////////////////////+//J/9Xt/+EI4wsOAQEBAAAAAAAAAAABAwAKAQADEgNRFFX48bX/zPr///7///////////////////////////////////////rM/NzR2MoF1A8WAQAAAAAAAgAACgcMAAcEGicXP1S9ISKJ0nL3REn0+oX/eNb///j/5v/////////////////////////////i///Gxv/+wfwnKv0k/v8AAP/5LvoxSf9e+f9NTv9P//9SSv9U//hxePjT+P/g4P/34vf5//f////9+/v9///////////9/6VTZihTUx8vEAs1LAgHLwT//wQlBQUiKAYGJQT//wQhBgYhIQIpBQgpKXb3sPW5/f//9//+/v///v/+/v///v/////x/6X/hf/8lfViIf8I/7kIBKcDBgQFAgIBAgECAgEBAgECAQABAB8AEDLxAPodtuz/nfzf9f/8///+/v/////9/v//////6//O///N///7//vz+v+5/zq3pjEApgACAAAAAAAAAAACAAIAAAE9AJNBTqT+Svzo7ff/6v///////////////////////////////////9Nx/3f9/y46MQc9JwYABwcAAAkKAAoAAAsADQAAAQElASZ8qnP3hv/2+f//+f////////////////////////////7r/+z/w3txgmV3OScULRoYBwgICAkJCgsLCwwLDQ0ODQ0AAg4kDzE/h3L/gPz7//3//v/////////////////////7////+vSX/KXXh3hrc2ZmRUQpJBcTCw0LGAwPDxEWDRAMDxAPEA8PERIZGJQ0YKX5hfn9//j//f////////////////////37/cz487GTnnB/du5n24E4LoEhqnBaMEYeGRcNDyAeDRQPEBMVDxUSIzK4H6uRu9D2v/j69fT/8f///////////f30//f++uz//PrEnf9u/+524ft5+/t+oftm+/9KSv//Lf8nIv//LP8qG///Kf8pOP+8///AwP/51Pn2//n//P///////////P/v///x7P////v///vn+/vuSf//YP////82/+c8MusXNhIzMxgLMwcrKwgHKwQtLQgHLQMdHQghHWz//2yEg8eEhP38///8/P///P/9/f///f////9g///B//uF/6b//0bpSAzq6AgG7ggWDAUFDAUGBAQEAwIDAgICAiUCCFL0BfosovT/pv/W+v//+v////////////////////////r/+/mh+k2kXBgMFwkLAwMDAwIDAQAAAQABAAAAAAAAAABmAAVfmzX6nvz28P7//P/////////////////////////////6//7//f83/Tc5GBQKFgsLAAAAAgECAAIAAQABAQAAAQAAAAAFAAQHRjPuTev5/fj/9f/////////////////////////////4///6//83/z8/FRYMGQwNAgIBAQEBAAAAAAAAAAAAAAAAAAAGAAUETFiFQnnq7p//m/////////////////////////////////////8//1VSICMWGBELAwcBAgEBAAAAAAAAAAAAAAAABwsVBhMRUVN2ZYqEkJb/lP////////////////////////////////////dX80pPJCESNyopBwgEBQIAAAAAAAAAAgUEAgUHPUBhLk8/VmmVXJyFmrD/ov/////////////////////////////8//z/8+FK6F9PPVAyNSwnBQgCNCQnAAAADgYXDhUUOUQ4U2F3S1Rga1+La4uWoZT/mv/////////////////////////////8/+v76NeH6IRfVGwxrXRlLjkiMSYhO1pZAAEAJjU8OlhFTmJXZ21dYHCLkp6xkIT/mv/////////////////////////////k/97r4f/s5uyMkOzsqOxzbOzRb8ZibdRr0f81Nf+/S79RXr/GZsZresbijuKZi+LQhND//9D/0M7//87/zv/////e/93//+/23v/h1f85//86OP//Of////82//84Nf/wNusxMfUXMRItLRUJLQb//wYjBg0jI4/53/vw+///+f/////8///7/P///P/////V///V///////////////////////////r/9nv8NcU1RASDwwTDRMPMChFW+Rt0/v/1//4/////////////////////////////////6c3/zP//ykf/x7//xn/Hir//xzIJRLTywcMERETBwYsCeQox+X61Pbu/P///v/////////////////////////////T/9H/tv3KreUqHPAMHA0TEAsEFAQdFwIBFwIJBgAEBgQHAgHNAQfV1Yz71fv////////////////////////////////////T//vV9//P/6bT11gH2wYHBAMABgAAAAAAAAEAAgAAAgIEBQkoCjcsq7D/ov/////////////////////////////////////6///5///p/+undd8VVggGAQAAAgAAAAEAEAYNBA0QBAoGSFyMRId5laT7s///////+//////////////////////////////////////////q5v//4v8gB///S/82AP//TP9YT/9m//9cXP//dP+nqf/8///+/f//////////////////////////////////////9v/8/P/////////////////////////////////////////////////9/f/////+/v/29v/2uuE85VlM5/mMhGfs6f+L/++R///69u3////+///5///t6P3////v/+/w//i4qe3/+fOv9LWw+vWnsbz3+fuT+3qU+fiLloL38+5/9pSP8uiKf47y4uiO6naS5ttqaGXl1bBynVNfmclIRkqWAwcDCgoKBw8GFwwJG9wXGhMf1vIc9ikY8fdvYCzy++WB1D5t4tMsIjDi1EIqOw4kOTMLDA0+LiUHLQkJJxYMEA0xDx4HKBgNIicWGhonIhoXFgsWFwoKBgYQDQ4OBgYHDgoAAAUICQgCBwQCAQEBAgEBBgkGBgMIDhMHEwkHGCkFBAkWMWcGYw0GazwGBQpmOCcHJAsGHwsFBQgfCgoDCgYDBgYFBQUHCQkFDAMFCRYGBAILEhIEEgQEFQoCAwYUCAgCBwICCAYGBwEFBgAFAAAFAAIAAAAAAQEEAwABAgcEBgQEBwkICAQHCQUJBAgKBg4DAgkFDAYCBQQBBwsBAgIGCAUBBQMBAwYDAgEDBQUDBgMCBQMJBwQGAgUJBQgIBAQEBAoEBgMFAgUFAgIKDQYCAQcHBgYGBQAFBgYGAAAGAAAGAAQMBAQJBAQJCQcEBAgPCDURCgiusToJCQOqAkGrAgQ/RUYBAQE4ARM7AQMNDBABAQMKAwkJAgMJCQkCBQgVCBsRCAg0NTEJCwRABC8+BAVAQzkEBQs8CS4+BgYdJSkHBQUWBQoUBwAJCQkHCQU5OyILCQtcCu5UEDT//+8RObD8s///qD7///+zQkH/Qvv/OxP57v8+Dwz4DNH4CwsyK8QJDAwpCSAhEx5scDgXOD2SNOGCPS/8/OI9OUP3RPb1Oyvy8flCJCHzGJ/rFAonNKUbCAgiCB0hUnHqY/Tke/L7/fJ67/7+///6//////////////////3/////+vX/9v//99j4+v7y0GT0V9z2YWHTw9tIfrjpf/fAnvH7/PSn9/3+/v/+/v7///////v/+vz/9q7n////u0rtTeHtTkvq7uBL6Pz////18/v//f///P/////5//////////////////////////z/////+vn/+f//+9L////2ybf/v///svD////H9P7//P///f/////6//////////3///////P/9///9tv////u2OP/zf//////////////////////////////////////////////////////////////////////////AAIAAgABAAAAAAAAAAAAAAAAAQIBAQICAxsjGwMEGBUdHRUWJQomCiUaMhQICBQCBQAGAAUAAAAAAAAAFhYWFhYWMTcxMTc3ODdGNzg+NCYwMCYmPCguKDwxPDcMDDcJCwYLBgsIGRkZGBgcgpCQkIKE1Mjv78jI8ez/7PHP//H///Hx/9v/2//r/+Gzs+Gjqp6TnqqeZnJmZnJyEhMSExITBgYLCwYGES45LhEKJR0tLR0oHhkeGR4gJygeHigcFxcXFxcXBQUFBQUFAAAAAAABAAMJCQMDDR04HQ0FJhE0NBElGBIVEhgVHhcCAhcDAQEBAQEBAAAAAAAAAAAAAAAAAQEBAQEBAwMYGAMVEA4ODxENEhkHBxgIEQEBARERAAAAAAAAAAAAAAAAFxcXFhYWNTU1NDQ0PT00ND00JCMkIiQkLiwjIywiMgYGBjIsBgYGBgYGFRkVGhcXaWpxcmtrrJ+soq6auKrf3qml6ozcjean3ZzBv5uSzoiViM6Zin+Kin9/V1RXVVlVDw8PEBAQBQUFBQUFBwYmJgYmFiIlIRURHBwXFx0dJRwcHCUsGBgYGBgYBwcHBwcHAAAAAAAAAgICAgICBAQZGQQUEBgiGRALFBIODhEKEwICAhMTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQcNBwEBCQUMDAULDQkFCg4KDhMAABQFAAAAAAADAgICAQEBEhISEBAQKioqKioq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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQACAQIPDgIIEAkXFgkMFwwoJwwNJw0kJA0NDQITEwIDEwMFBQMCBQIBAQIBAQEBAQEAAQAAAAAAAAABAQAAAQAAAAAAAAAAAAAAAAAAAAABAAEBAQEBAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEBAQEAAQABAQAAAQABAQAAAQABAQAAAQACAgAAAgACAgAAAwACAgAAAgABAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAIAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgAAAgAIBwAACAALCwAACwAMDAAADAANDQACAgADAwAAAwACAgAAAgABAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAQABAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMUsmS1ImTClTKTNTKBczFxUzFg8UDwYUDQIFAgIFAQACAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAgAAAgAAAAEAAAIAAgAAAgIAAgMAAgMDAwMDAwIDAgQDAgoECiQECjkkOU0kOT5NPk9NPjxPPD9PPC0/LTE/LSYxJjExJiYxJikxJiYpJjgpJkE4QTk4QTI5Mkg5Mj5IPmNIPTpjOkJjOTVBNS9BMyMtIygtIg8nDxYnDQsTCw0TCQUMBQgMBAIHAgMHAQACAAACAAAAAAAAAAEAAQgAAg4JDhIJDzISMjISM1UyVUQyVTFDMSZDJlJAUzJAUzMyMygyMxUoFRQoFAYUBQUTBQMFAgMEAgADAAEDAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAEAAAMBAwABAwMAAwAAAwQBBAEABCQBJCsBJE0sTUUsTU9GT0hGTz9IPzBIPzEwMTAwMTIwMjEwMioxKj4xKjg+OEA+ODlBOUBBOUlBSUBBSWRBY01AY0NNQ0pNQi9KLyxILiksKCsrJxYqFiIpFA4hDg8hDQgOCAoOCAQKBAYJAwAFAAIFAAABAAMBAAgDCAgECREJEQ8JEjIQMjQQMkQ0RDQ0QyY0JkAzQDI1MTA1MigxKCIxJxQiFBYiEwUUBQUVBQMFAwQFAwEDAgMDAQACAAICAAABAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQUAASsFKyEFK0UhRTchRUc3Rzk3Ry85Lzo5Ly86Lz06LzA9MEA9MD1APUJAPT9CPzhCPz84Pzk4Pz86Pzc5Pks2SzU3Skc0Rz40Ris9LDo+Kio4Ky85KSIuIiAvIBAeEBwfDwsaCw4aCgcMBwoNBgMJAwYJAgMFAgMFAwgDBwQDCA8FDwoFEDMKMxwKMzQcNB4cM0AeQDUeNTAMMBUMMSIWIQoVIRULFAcKFAUHBQQHBQQEBAQEBAMEAwMDAwIDAgIDAgECAQICAQECAAICAAACAAECAAABAAEBAAABAAEBAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAAIBAAACAAQCAAAEAAYEAAAGAAgHAAEIAQ0IAQUNBRENBSERISARITcgNykgNzkpOCopOTkrOCwrOTosOi8sOz0wPTMwPj80PzY0QDY2NjY2Njc2NzU2NzQ1NDI0NDIyMi8xMjsvOyguOzcoNycoNi0mLSQmLR8kHxUjHhsVGxQVGg4UDg8UDQoOCg0OCgcMBwQMBgQEBAMEAwQCBAMDBQkDCQcDChsIGwoHHB4KHgUKHjUFNQsFCxUFFQcFFQoHCgYHCgcGBgUGBgQFBAQFBAQEAwMEBAMDAwMDAwMDAwMDAgIDAgMDAgIDAgMDAgICAgICAgECAQICAQECAQICAQECAQICAQECAQICAQACAAECAAACAAEBAAMCAgIBAwMCAwcCAwUIBQoIBQcKBwwKBwgMCA0MCA0NDRMNDRETERUTESAVIBwVICkcKR8cKSofKiAfKisgKiEgKy0iLSQiLjElMSglMTMoMyooNDQqNCsqNDIrMioqMjAqMCkqMC4pLScoLScnJyYnJyYmJSQlJSMkIyMkIxUjFSAjFBMgFBQgEw8TDxITDg0SDRASDQQPBQ4QBAMNAwwOAwILAgoMAwcJBggKBwoICggICgUIBQkIBQsJCwUJBQcLBwsLBwYLBgkLBgUJBQkJBQQJBAgJBAQIAwgIBAMIAwcIAwMHAwcHAwMHAwYHAwMGAwYGAwIGAgYGAgIFAgUFAgMFAwUFAwIFAgQFAgIEAgQEAgIEAgQEAgIEAgQEAgIEAgwEAggMCQ0MCQoNCg8NCgwPDBAPDA0QDRUQDRMVExYVExUWFRcWFRwXHBgXHB8YHxkYHyAZIBoZICEaIRwaISQcJB0cJCYeJiEeJyghKCEhKCkhKSEhKSghKCEhKCchJyEhJyYhJiAhJiUgJCAgJCQgIx8gIyIfIh4fIiAeIB0eIBMdExwdExIcEhIcEhASEBASEA4QDg8QDgwPDA4PDAoOCg0OCgkNCQwNCAgMCAwMCAkMCQ0MCQUNBQsNCwsWCwkWCQkWCQgWCAgWCAcWBwcWBwYWBgYWBgYWBgUWBQUWBQUWBQUWBQUWBQUWBQ0WDQ0WDg8WDxAWEBUWFRYWFhcWFxgWGBkWGRoWGhwWHB0WHSAWICAWICAWICAWICAWIB8WHx8WHx4WHh0WHR0WHRwWHBEWERAWEA8WDw4WDg0WDQwWDAwWDA0WDQsW//////////////////////////7//v7//vP+87v+89q72pS72r+Uv4+Uv76PvouPvrCLsIuLsLWLtYuLtdKL0o2L0uCN4JON4PiT+LGT+P+x//ex///3///3//////////////////////////////////////////////////7//vb//rv2u1H2u5RRlDpRlI86j0c6j4tHi0hHi4tIi2VIi4tli2Vli41ljWVljZNlk2Vlk7FlsWJlsfdi9/Vi9//1///1//////////////////////////////////////////////////b/9tb/9lHWUR3WUTodOhkdOkcZRx8ZR0gfSCcfSGUnZS0nZWUtZTQtZWU0ZTE0ZWUxZSsxZWIrYjErYvUx9eAx9f/g///g/////////////////////////////////////////////////9b/1nz/1h18HRZ8HRkWGRAWGR8QHxMQHycTJxoTJy0aLRcaLTQXNBoXNDEaMSIaMSsiKx0iKzEdMRIdMeAS4EoS4P9K//9K/////////////////////////////////////////////////3z/fHj/fBZ4FhV4FhAVEAwVEBMMEwgMExoIGgYIGhcGFwYGFxoGGgcGGiIHIgoHIh0KHQQKHRIEEgcEEkoHShwHSv8c//8c/////////////////////////////////////////////////3j/eEf/eBVHFRZHFQwWDAkWDAgJCAgJCAYIBgcIBgYHBgUHBgcFBwUFBwoFCgMFCgQDBAIDBAcCBwYCBxwGHBsGHP8b//8b/////////////////////////////////////////////////0f/Ry//RxYvFhEvFgkRCQoRCQgKCAcKCAcHBwYHBwUGBQUGBQUFBQMFBQMDAwIDAwICAgECAgYBBgIBBhsCGxgCG/8Y/+sY///r///r//////////////////////////////////////3//y/9LzL9LxEyERMyEQoTCgsTCgcLBwgLBwYIBgYIBgUGBQUGBQMFAwMFAwIDAgEDAgEBAQABAQIAAgMAAhgDGBcDGOsX69UX6//V///V//////////////////////////////////3//fT//TL0MjT0MhM0ExY0EwsWCwsWCwgLCAkLCAYJBgYJBgUGBQQGBQMEAwIEAwECAQACAQAAAAAAAAMAAwQAAxcEFxgEF9UY1dwY1f/c///c//////////////////////////////////T/9N3/9DTdNDTdNBY0FhU0FgsVCwwVCwkMCQgMCQYIBgYIBgQGBAQGBAIEAgEEAgABAAABAAAAAAAAAAQABAQABBgEGCAEGNwg3Lcg3P+3//+3/////////////////////////////////93/3XX/3TR1NCx1NBUsFREsFQwRDA0RDAgNCAkNCAYJBgUJBgQFBAMFBAEDAQEDAQABAAABAAAAAAAAAAQABAQABCAEIB8EILcft2sft/9r//9r/////////////////////////////////3X/dX7/dSx+LC9+LBEvEQovEQ0KDQ0KDQkNCQkNCQUJBQUJBQMFAwMFAwEDAQADAQAAAAAAAAAAAAAAAAQABAQABB8EHykEH2spa84pa//O///O/////////////////////////////////37/fpD/fi+QLzKQLwoyCgwyCg0MDQgMDQkICQgICQUIBQUIBQMFAwIFAwACAAACAAAAAAAAAAAAAAEAAAQBBAoBBCkKKS0KKc4tzuotzv/q///q/////////////////////////////////5D/kG3/kDJtMidtMgwnDAwnDAgMCAgMCAgICAgICAUIBQQIBQIEAgEEAgABAAABAAAAAAAAAAEAAQEAAQoBCgsBCi0LLTgLLeo46us46v/r///r//////////////////////////////7//23+bU/+bSdPJxpPJwwaDAoaDAgKCAcKCAgHCAYHCAQGBAMGBAEDAQADAQAAAAAAAAAAAAAAAAEAAQEAAQsBCwsBCzgLOEgLOOtI6/9I6/////////////////////////////////7//v7//k/+T1X+TxpVGhhVGgoYCgwYCgcMBwkMBwYJBgcJBgMHAwYHAwAGAAUGAAAFAAAFAAAAAAIAAAECAQgCAQsICxgIC0gYSGEYSP9h//9h//////////////////////////////////7//vz//lX8VYr8VRiKGHGKGAxxDHVxDAl1CW51CQduB1RuBwZUBj1UBgU9BT09BQA9ADg9AAI4Ajk4Agg5CD05CBg9GEM9GGFDYYxDYf+M//2M///9///9//////////////////////////z//Pz//Ir8ivv8inH7cf37cXX9dfr9dW76bvr6blT6VPn6VD35PfX5PT31PfX1PTj1OO/1ODnvOdLvOT3SPdXSPUPVQ77VQ4y+jNq+jP3a/fna/f/5///5///////////////////////8//////z7//7///v9//P+//36/9rz//r6/7/a//r5/76///n1/7C+//X1/7Ww//Xv/9K1/+/S/+DS/9LV//jg/9W+///4/77a/////9r5//////n/////////FBUPExoYHiscGyofNjgqJjQ7QUNIQz5JREdPYFVrVUpra0p2RlFxdFNjQ0BNT0FGNCc2LR8aICAaHyYbGhgUERQHExIGBhEDEAsDAgoHCgkHBggGCQoGBgoHCw4ICA4KDRAKCA4MHCkbEBkcNkw7Slt6ZmyEe2LgiJLf2Yvei5Xg35Kxh3SkpHR7XFNfXlE7KRMaKyIfEw8PCAgFAgABAwIBAAAAAAAAAAIAAAIAAQEAAAEAAQEAAAEAAQEAAAEABwwJDA8RFCYXKzxcVI92c4v/oen///L/6Oz//+z/5NH//8//uon//4jqZT/06DcrKhkeGBQRBAICAwIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABICdHPRx+QXWQgWWggv+2uv////////////////////////////n///r87jL//zb4Gx329R7aEgjn5gjmBAXg4QK8BwHDxACBAgN9dQFdAwNYWAODBwtycQo9DxJAQBJBXpz//6P/qb///8j/zP////////////////////////////////7///3//fn///n/+d7//+L/6e///+z/69r//9r/zqT//6P/o4j//4j/fqj//6f/l1z//17/XmH//17/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Gisf////Gi0r////Gi4t////GjAu////Gikw////GjMp////GjEz////GiMx////GiMj////GiEj////GiAh////GhYg////GhYW////GhYW////08iIyIiIyMyIzJOIzO+T74ST7/yE/KmE/P+p//ip///4///4//////////////////////////////////////////////////v/+///+/L/8tH/8uTR5JnR5MuZy5mZy8iZyJuZyNOb04ibiIhdiFtdiJNbk1lbk4RZhFVZhKlVqVdVqfhX+N5X+P/e///e//////////////////////////////////////////////////////H//9Hx0Wbx0ZlmmWhmmZlomWNomZtjm2Zjm4hmiF1mXVtCWz9CW1k/WTs/WVU7VTg7VVc4VzY4V9423uI23v/i///i//////////////////////////////////////////////////H/8cz/8WbMZj/MZmg/aDs/aGM7Y0M7Y2ZDZjJDZl0yXUIyQj8nPyUnPzslOyQlOzgkOB4kODYeNh4eNuIe4sYe4v/G///G/////////////////////////////////////////////////8z/zMv/zD/LPw/LPzsPOwoPO0MKQx0KQzIdMhodMkIaQicaJyUQJR8QJSQfJB8fJB4fHhsfHh4bHhsbHsYbxkQbxv9E//9E/////////////////////////////////////////////////8v/yxv/yw8bDwkbDwoJCgYJCh0GHQkGHRoJGgoJGicKJxAKEB8LHw0LHx8NHw8NHxsPGxwPGxscGxMcG0QTRDATRP8w//8w//////////////////////////////////////////////X//xv1Gxn1GwkZCQcZCQYHBgQHBgkECQcECQoHCggHChAIEAsICw0LDQ0LDQ8NDw8NDxwPHAcPHBMHEwwHEzAMMCwMMP8s//ws///8///8//////////////////////////////////X/9ez/9RnsGRjsGQcYBwcYBwQHBAIHBAcCBwUCBwgFCAgFCAsICwsICw0JDQ0JDQ8NDwgNDwcIBwcIBwwHDA0HDCwNLCwNLPws/PYs/P/2///2/////////////////////////////////+z/7OX/7BjlGBnlGAcZBwYZBwIGAgEGAgUBBQQBBQgECAcECAsHCwkHCQ0HDRgHDQgYCA8YCAcPBwgPBw0IDQ8IDSwPLCoPLPYq9t0q9v/d///d/////////////////////////////////+X/5Z//5RmfGRefGQYXBgQXBgEEAQAEAQQABAIABAcCBwUCBwkFCQcFBxgUGA8UGA8PDw8PDwgPCAAPCA8ADwoADyoKKiMKKt0j3d8j3f/f///f/////////////////////////////////5//n4X/nxeFFxaFFwQWBAQWBAAEAAAEAAIAAgEAAgUBBQQBBQcEBxQEFA8NDw8NDw8PDw8PDwAPAAAPAAoACgsACiMLIyULI98l37ol3/+6//+6/////////////////////////////////4X/hcH/hRbBFhjBFgQYBAUYBAAFAAAFAAEAAQAAAQQABA4ABBQOFA0ODQ8NDw8NDw8PDw8PDwAPAAAPAAsACwoACyUKJSEKJbohunIhuv9y//9y/////////////////////////////////8H/wcr/wRjKGCzKGAUsBQYsBQAGAAAGAAAAAAQAAA4EDgkEDg0JDQ0JDQ8MDw8MDw8PDw8PDwAPAAAPAAoACgYACiEGISIGIXIicnUicv91//91/////////////////////////////////8r/ysP/yizDLCnDLAYpBgYpBgAGAAAGAAQABAQABAkECQkECQ0JDQwJDA8MDw8MDw8PDw8PDwAPAAEPAAYBBggBBiIIIiUIInUldV8ldf9f//9f/////////////////////////////////8P/w+v/wynrKSzrKQYsBhEsBgARAAERAAQBBAMBBAkDCQkDCQwJDAwJDA8MDw4MDw8ODwAODwEAAQAAAQgACAcACCUHJSUHJV8lX1QlX/9U//xU///8///8/////////////////////////+v/6/v/6yz7LEb7LBFGERJGEQESAQESAQMBAwIBAwkCCQgCCQwIDAwIDA4MDg0MDgANAAYNAAAGABAGAAcQBwsQByULJSYLJVQmVE8mVPxP/PZP/P/2///2//////////////////////////v/+/b/+0b2Rkz2RhJMEhpMEgEaAQsaAQILAgULAggFCAYFCAwGDAwGDA1DDVhDDQZYBmBYBhBgEHFgEAtxC3FxCyZxJnJxJk9yT45yT/aO9vOO9v/z///z//////////////////////////b/9vD/9kzwTG7wTBpuGkBuGgtACzlACwU5BTA5BQYwBjIwBgwyDEMyQ1jwWPPwWGDzYPjzYHH4cfv4cXH7cfv7cXL7cvz7co78jv/8jvP/8///8/////////////////////////////////D/8Pz/8G78bsv8bkDLQKbLQDmmOa2mOTCtMMGtMDLBMuPBMkPjQ/Dj08zI8PP40+/M8Pj70/zv8Pv70//88Pv80///8Pz/0///8P//0///8P//0///8P//0///8P//0///8P//0///8P/80/v/8PzL0/L78Mum0+Ty8Kat08vk8K3B08jL8MHjEQ8KDRQMDgsJBwkHCQkHBggGCAgGBggGCgsICAsJDxAMCw8RFh4ZHyQhJCwhFCAZNTowPUZRR0hSS0JQRkhYYExcTEFcXEBhNzZWUTE/MDA/RjcuJCAbHCEWGRkRCw4IAwMCAgMCAQEAAQIBAQEAAQIBAgIBAQMBAwQCAgQCBgcEBAgGERMNCw8OFRsTGiksTWVSR1lfbnR2eXe6kZTQuoLfg4bV0Ybeclzc1WSJTDVybjBAHhIrLhUUBAMDBAQDAQADAQAAAAAAAAAAAAAAAAAAAAAAAAAMAAQIBwQGAAABAAAABggCAwoEFi8ODzEqTGRGS2n8g8n9/tL/2+X//+z/6e7//+//5q///6X/i1T//1NYOBk7ORciBgMMDwUKEQ9OSA5sDAtwbwuNDAqpoAhoCBJ2cBK8EA3HtQ3gCQrW1wfYCAPf2gHSCi7d4DLyUv739f38/f/7/v///////////////////////////2j//2vAUTevsTpoIh1ZVh5IcYz//5j/mLD//63/son//4f/kNn//9f/2OP//+z/6Of//+f/5+r//+z/5/j///n/+vz///n/+v///////////////////////////////9H//9H/xoP//4L/em3//3L/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Hxoc////Hxka////HxYZ////HxgW////HxoY////HyYa////Hyom////Hy4q////Hy4u////HzAu////HyYw////HyQm////HyUk////HyEl////OjsTETcdR0wpKEo4UWxBQG5ZdZlla52PoJiTlZm/lYC3soClemabl1lOUVBBTF01VkIuKj0iODgeFi0ULiUVFygRLScTDyIPKTsTDzITMzITEjEWNy8YGDAYNDocFi4QMjcTFj0TQDIWDCMMJTMMCy0MAwUFAgIKEi4gHCk4TW1cU2SDf6yenKvYuuLm6OL/3Mb//8njrFTP1F+HPSZpaicyEAwZHQ4QAgEIBgECAAAAAAAAAAAAAAAAAQECAAAFAgIMDAIUBQsaGAopDBArJw8RDQIREAIcAQEVFAEJAgIDAwIDCBT//xb/I0H//0b/XIv//5H/odv//9//6v///////+X//+T/2o///4f/cTb//zf/IBX//xb/CwX//wT/AgH//wH/AQD//wD/AQj//w3/EBr//xz/IDP//zT/NBr//xv/FyX//yT/HQ///w//CAX//wb///////////////////////////////////////////////////////////////////////////////////z///z//v//////////////////////////////////////////////////////////////Y25i////Y4du////Y6CH////Y5ig////Y4OY////Y3iD////Y3l4////Y1t5////Y1pb////Y0pa////Y0BK////Y1hA////Y1hY////Y1BY////Y1hQ////Y1pY////Y0pa////AAAAAAAAAAAAAAAKAAcNDwkiDBEmJA8/DQw+TBRgEhJcXxRLEQpGRAoXBAQODgQGAQEEBAECAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDAAABCxoQBREPH0glK09RZJ9qWovLpr7n4Lf/tZD//5Dog0Tb2ER1NBlaYBseDAQNDQMJAAAEBAADAAAEAQAAAAAAAAAAAAAAAAAAAAEAAAEAAAAAAQAAAAAAAAAAAAMCAAEDAQADAgABAAAAAQAAAwQHBgMHCRMKFBwhLlQ0LU1bXcxrddS44v/Iyv/s/+ns7evH2HawsXZoYiJUSBwxDgkcGwkPBAMHBwMEAQAAAAAAAAAAAAAAAAABAgAAAAAAAAABAAAAAwAAAAAAAAAJAAYICAcJBQQGBwUHAgEEBwMHHR8tLyFFKjdQSC9PPGJdVFlsc6+Aga+cxOesqejO58PT08SusG+doHFxUTpTVjs9KBkqKBciDwwZGw4QCwsODQoMDAwOBwUGCQMKAgECAwMLCwMECQIKBAAFAg4OBwsWDhQdIBccGhojJh0oHyEwJxsoP1hWU1VjVlxhWlVeWW9cZXeZgZyhoJyiqc6pqs6x1bGuqaaKoXCDemdaVTxFQTk4LCcrLCgnGxAaGhAYCQgREgkHBwYIAgICBQUDAwUHCgMJDQUFBgcGCw0RFCEWICk7Kio8QCxGMDJPSy9AMjNATT5VMi0vKistNDs2ODw9TotRRoBmn6CFfZqUqbKgoLK0qYqwsY+SeFd/gFldPzVKSzY4IBsiIhsdFBIYEQ8QDQQQDgMNAwMPDQIDBAgHBAUICQMMCwMMBgkUDg8KDSYMCyUVKCYXFiYXMCMfHiMfKjAsIi8pV2WPn3SfdHueoH2ogpispJKvlaSws6awqraxsrbLtabHx6a+nX+1toCgeGScpGiUYl6PjV2NVkeHjUtsQ0FlXjxWOChSWy5lLThha0GBPj96dDhyNyxwdjBnLkJkdFB6UFB6fVN/TU95cUdySFJwdVaPAQAAt7rBAQEAt8HIAQABt8jAAQAAt8DUAQAAt9TNAQAAt83AAQAAt8CxAQAAt7GxAQEAt7GQAQIBt5CFAQACt4WLAQAAt4ugAQEAt6CcAQABt5yMAQAAt4yTAQAAt5OaAQAAt5qd///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////6///7+v/9///+/v/9///9/v/+///9/f/////////////////9///+/f/////////////////////////////9/f/+///9/v/9///9/f/8/////P////sVFPsU/f8XGP8W/fwZGvwa/f0cHP0Z/P8hJP8y//9AQv9r//+DjP+Z/f+hpP+e//+Sjv9v//9TVf89//8uKf8i//4gIP0f/P4eHv4g//8dHP8a//8WFP8UFRX//xf/GBb//xf/Ghv//x7/HRn//xr/JDP//zD/Qmz//2v/jJn//5L/o5///6L/j3D//3X/VT3//0v/KSL//yr/ISD//yH/ICH//yL/HBv//x3/FRT//xX/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////LioNEC4UNDUXDycQKyERDh0OIyUSESQSJSgTGTAYLygXFicTKisVFCoVLS8XDRwKIR8MCx4MIzIQDzAWN0QcHEQiU1kuLVhMZYZZWoagjZmnqZrFmIW/wISEfnd8enJVbmBPRlQ1UEItL0QaPUAUDTAPAAAAAAAAAgQCAAMNBggaFwcjCQ0tKg0WCwoXFgoWBwYQEAYNBQQICAQGAAACAQABAAACAAAAAAIBAQIEDBMUFRMoJEU+P0Z4a72ckbTPxere3+v/56f//6nummvh4muhUzOLjTdJHRQuMRcTBAAGBgABAgD//wD/AhP//xb/HTD//zP/NB3//x3/Gxz//xz/GRT//xT/DAr//wr/BgT//wT/AgL//wP/BQn//w//GSz//yn/Q33//4v/l9P//9T/4f///////+///+7/7qf//6r/k07//0r/Ohn//xj/CgT//wP/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Y1NW////Y0hT////Y0tI////Y05L////Y0VO////Y0ZF////Y01G////Y0BN////Y1tA////Y2hb////Y3No////Y5Vz////Y5OV////Y4mT////Y4OJ////Y3uD////Y2F7////AAAAAAAAAAAAAAAAAAEAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAwIHBAQLCgQPBAYTGgpSCQ9VVxCWDAqZjwg1BQUwNQYbAwMVFQMHAQEFBAACAAAAAAAAAAACAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAABAQEDAAABAAECAQACERgSDRIcKT03MTZhSZZ7dY/Np+Lo5t//45T//5PcgkTBxkVsNRlSVBkcDgcODQcDAgACAAAAAgAGBwAHAAAHCAAAAAAAAAAAAAAAAAAGAAMEBAIDAQECBAIDAQABAQAGAAACAgECAAEBBAMEAwQFBgcIDx0RGCgxNWRAOFpceM17h9S/4//NzP/q/9zp5te7x22opGpLVCA3OiIcDgQJCAMGAgEFBgIHHhwsKhssGgwpJQsjCQofHQkNBhAJBw0VDgwUFQwOBwYJBQQEAwoECA0PDAwODQsMCwwODAoMEBIRDA0WIzsqGigpP2NASGxQirtuWLCPyOCtrOTD3bi7vr6lo0yQjklzQSlrbCleIR9QUB8xISMvLiItOTpRUTpINS9CQS9QJhRDRBUwDyMpKCMhFw8VFxAVCgkPDwkWBAsMDg4ODQwMDw8OCAgIDw0NDhgPFiIjJjUtJi0rRk5EOkdCWY9UW5aYq8GmqL7Au6PCv56bjnWRkHN4cWN2fGNsXz9oaD9bPTxZWz1WMCkvLCgpJy4oJi0hKhkiGxsRFQ4MDA4LCwkKCAgICg8KDA8YDAwbEgoJBwcICQgJCgoNCwkVDhYaFRIXHyQlISEnPURFPDxSW5hvYo2NqcOqpMO6xJm8vJuojHGan3d+YlhiY1lQUEA/P0A1PTovMDIwU1FygFxzV0pwaUZfRTxecElhRUNeWD5ZPDtXWT1hO1VeaF96W0J3dD99Njhydjx8PU19ektpSkxoak5tUVxvgm+QcoeRkYeZiKWZpq6+tL3Avr3LvKrIxauoq5inr5utknympnujdmmepG6fZmKZiVh4AAAApZmNAAAApY18AAAApXx9AAAApX2DAAAApYOWAAAApZafAAAApZ+oAAAApaiaAAAApZqgAAAApaCuAAAApa6zAAAApbPLAAAApcvWAAAApda7AAAApbu+AAAApb68AAAApby4///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+/v/+///////////9/f/9/////P/9///9/v/////////////////////////////////////////////+///////////9///8/f/9///6+v/7///7/P/8/f0iIv0Z/v8YF/8W/PwVFv8d//8fH/8n/f8rLP9C//9ZYP+A//+Rl/+Y//+bm/+W//+Lhf9x//5bV/5L/v83Mf8i//wYGfwf//8bG/8W/vgXFvgX+fkXGPoeIxv//xz/GBb//xf/Fx7//yH/Hyj//yj/LUP//0T/YID//3r/l5n//5n/nJf//5j/hnH//3r/WE3//1D/MyT//yz/HCL//yP/HBj//xr/Fxj//xj/GB7//x7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////";
// The carving is in the same local units as the hat and coat. In particular,
// every lock is cut in head space so the grain continues across the parting.
function makeCarvedHead(T,wood){
  const head=new T.Group(),{PI,sin,cos,abs,max,min}=Math, rad=PI/180;
  let seed=39;
  const chip=()=>((seed=seed*16807%2147483647)/2147483647-.5);
  function piece(geo,material,soft=.26){
    geo.scale(1,1,.91);
    geo.computeVertexNormals();
    const g=geo.toNonIndexed(),normals=g.attributes.normal.clone();
    g.computeVertexNormals();
    const n=g.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
    for(let i=0;i<n.count;i++){
      a.fromBufferAttribute(n,i).lerp(b.fromBufferAttribute(normals,i),soft).normalize();
      n.setXYZ(i,a.x,a.y,a.z);
    }
    head.add(new T.Mesh(g,material));
  }
  // Rows run from crown to chin, columns left to right on the visible face.
  function surface(cols,rows,wrap,material,at,soft){
    const pos=[],ind=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<cols;i++){
      pos.push(...at(i,j));
      if(!j||(!wrap&&i===cols-1))continue;
      const c=j*cols+i,d=j*cols+(i+1)%cols,a=c-cols,b=d-cols;
      if(chip()>0)ind.push(a,c,b,c,d,b);
      else ind.push(a,c,d,a,d,b);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(ind);
    piece(g,material,soft);
  }
  // The shoulders of the cheeks stay full almost to the bottom third.
  const cheeks=[[154,0,0],[145,63,54],[127,100,89],[101,131,116],[70,154,136],
    [35,168,151],[0,175,158],[-25,177,160],[-44,177,160],[-64,176,159],
    [-87,171,155],[-112,160,146],[-134,145,134],[-153,125,116],
    [-169,99,94],[-181,73,71],[-189,43,43],[-192,0,0]];
  surface(38,cheeks.length-1,true,wood(0xffcf9c),(i,j)=>{
    const [y,w,d]=cheeks[j],theta=2*PI*(i+.28*chip()+.24*(j%2))/38;
    const k=w&&(y<-72||y>0||cos(theta)<.67)?1:.13;
    return [w*sin(theta)+k*chip()*1.8,y+k*chip()*3,19+d*cos(theta)+k*chip()*1.6];
  },.57);
  // Shallow inlaid ovals follow the curvature of the face.
  for(const side of [-1,1]){
    const geo=new T.SphereGeometry(1,22,12),p=geo.attributes.position,tones=[];
    for(let i=0;i<p.count;i++){
      const x=side*69+10.6*p.getX(i),v=p.getY(i),y=-44+18.7*v;
      const z=19+160*Math.sqrt(1-x*x/(177*177))-.86*v*v;
      p.setXYZ(i,x,y,z+.4+3.3*p.getZ(i));
      const col=new T.Color(0x102b43).lerp(new T.Color(0x216061),max(0,-v)**2);
      tones.push(...col.toArray());
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(tones,3));
    piece(geo,wood(0xffffff,{vertexColors:true}),.81);
  }
  const nose=new T.SphereGeometry(1,14,9),np=nose.attributes.position;
  for(let i=0;i<np.count;i++){
    const r=22.4+.95*chip();
    np.setXYZ(i,np.getX(i)*r,-45+np.getY(i)*r,191+np.getZ(i)*r);
  }
  piece(nose,wood(0x783b22),.18);

  // Cross sections of the hair blank, including the tucked-in nape. The
  // crown is off-centre, above the short side of the swept fringe.
  const profile=[[193,1,1,36],[188,52,42,32],[176,95,77,25],[154,137,112,16],
    [130,169,134,9],[99,190,152,4],[65,203,168,1],[29,211,177,0],
    [-6,212,183,0],[-42,205,177,0],[-74,190,164,0],[-99,168,148,0],
    [-120,137,125,0],[-141,96,94,0],[-156,49,55,0],[-163,0,0,0]];
  function shell(deg,y,lift=0){
    let j=1;
    while(j<profile.length-1&&profile[j][0]>y)j++;
    const a=profile[j-1],b=profile[j],f=(a[0]-y)/(a[0]-b[0]);
    const r=i=>a[i]*(1-f)+b[i]*f;
    return [r(3)+(r(1)+.65*lift)*sin(deg*rad),y,-9+(r(2)+lift)*cos(deg*rad)];
  }
  surface(44,16,true,wood(0xcc8444),(i,j)=>{
    const angle=360*(i+.23*chip()+.18*(j%2))/44;
    const f=min(1,max(0,(cos(angle*rad)-.06)/.81));
    const rim=-142+235*f*f*(3-2*f);
    if(j===16)return [0,0,0];
    const t=j/15;
    return shell(angle,193+(rim-193)*t*t*(1.62-.62*t)+t*chip()*6,
      j===15?-15:chip()*5);
  });
  // Each lock is a closed, ridged spindle. Each row specifies its left and
  // right edges in longitude and height, then the depth of the raised ridge.
  const honey=wood(0xe8a054),wheat=wood(0xf0ac60),amber=wood(0xdc9146);
  const cut=[[0,-.07],[.04,.41],[.16,.78],[.36,.97],[.56,1],[.79,.84],
    [.945,.56],[1,.08],[.96,-.71],[.72,-1.24],[.32,-1.24],[.04,-.71]];
  function lock(mat,rows){
    surface(cut.length,rows.length-1,true,mat,(i,j)=>{
      const [left,high,right,low,r]=rows[j],[u,h]=cut[i];
      const edge=j===0||j===rows.length-1;
      const x=left+u*(right-left),y=high+u*(low-high);
      return shell(x+(edge?0:.74*chip()),y+(edge?0:3*chip()),h*r+(edge?-4:2.9*chip()));
    },.19);
  }
  // Lower locks curl round the back and under the ears.
  for(let i=0;i<9;i++){
    const a=70+27*i,bend=(i<4?-1:1)*(8+5*cos(i*2.3));
    const end=-91-54*sin(i*PI/8)+8*sin(i*4);
    lock([honey,amber,honey][i%3],[
      [a-4,114,a+6,116,3],[a-18,81,a+12,90,13],
      [a-19,34,a+17,56,15],[a-19,-13,a+18,13,16],
      [a-17,-49,a+15,-32,19],[a-14,end+34,a+13,end+49,19],
      [a-9+bend*.55,end+9,a+8+bend*.65,end+21,13],
      [a+bend,end,a+bend,end,0]
    ]);
  }
  for(let i=0;i<8;i++){
    const a=83+27*i,b=-14+5*cos(i*2),tip=-33-21*cos(i*2.8);
    lock([wheat,honey,honey,amber][i%4],[
      [a,191,a,191,0],[a-15,180,a+19,181,8],
      [a-19,154,a+22,159,13],[a-22,115,a+21,128,19],
      [a-22,75,a+18,91,24],[a-23,41,a+12,54,25],
      [a-22,tip+23,a+3,tip+34,28],[a-19,tip+6,a-6,tip+17,22],
      [a+b,tip,a+b,tip,0]
    ]);
  }
  // A low side part and broad overlapping planes rather than vertical spikes.
  lock(honey,[[19,189,19,189,0],[22,172,65,178,8],[29,135,74,145,18],
    [36,99,79,110,21],[41,61,79,70,18],[50,22,77,28,20],
    [58,-9,72,-3,16],[67,-47,67,-47,0]]);
  lock(amber,[[-48,179,-48,179,0],[-81,148,-29,159,15],[-85,108,-34,117,22],
    [-87,67,-41,70,21],[-85,31,-48,31,16],[-81,-9,-53,5,18],
    [-75,-41,-56,-30,17],[-60,-80,-60,-80,0]]);
  lock(honey,[[-4,190,-4,190,0],[-50,166,11,173,12],[-57,130,1,150,23],
    [-61,93,-1,117,24],[-61,60,-5,81,21],[-60,36,-10,52,19],
    [-59,21,-18,33,21],[-58,10,-38,16,21],[-57,5,-57,5,0]]);
  lock(wheat,[[22,192,22,192,0],[14,177,55,173,9],[15,148,64,141,19],
    [21,113,68,94,24],[26,80,68,57,27],[35,53,67,24,29],
    [46,26,64,7,23],[55,8,61,1,16],[60,-5,60,-5,0]]);
  lock(wheat,[[3,192,3,192,0],[-18,179,38,177,12],[-10,154,38,146,24],
    [-5,125,33,115,31],[-9,97,27,85,36],[-13,74,21,65,38],
    [-17,52,11,47,39],[-19,37,0,35,36],[-20,28,-12,28,30],
    [-21,24,-19,24,23],[-21,24,-21,24,0]]);
  lock(honey,[[4,192,4,192,0],[-42,181,18,178,9],[-60,159,13,164,20],
    [-67,133,3,147,25],[-69,107,-12,123,32],[-68,83,-29,99,35],
    [-68,68,-49,77,30],[-69,62,-69,62,0]]);
  return head;
}

// Closed carved solids in the figurine's own units. Non-indexed corners keep
// adjacent knife cuts independent while their positions meet exactly.
function keepsakeCarving(T, material, name) {
  const pos=[], tint=[], uv=[];
  function facet(a,b,c,tone,reverse) {
    const p=reverse?c:b, q=reverse?b:c;
    // Pick a projection along the dominant normal for the wood on end grain.
    const u=p[0]-a[0],v=p[1]-a[1],w=p[2]-a[2];
    const x=q[0]-a[0],y=q[1]-a[1],z=q[2]-a[2];
    const nx=Math.abs(v*z-w*y),ny=Math.abs(w*x-u*z),nz=Math.abs(u*y-v*x);
    const side=nx>nz&&nx>ny, end=ny>nz&&ny>=nx;
    for(const pt of [a,p,q]){
      pos.push(...pt);
      tint.push(tone,tone,tone);
      uv.push(.5+pt[side?2:0]/256,.5+pt[end?2:1]/256);
    }
  }
  function bridge(a,b,k,shade=1,flip=false) {
    for(let i=0;i<a.length;i++){
      const next=(i+1)%a.length;
      const tone=shade*(1+.022*Math.sin(i*8.47+k*9.1));
      if((i+k)%2){
        facet(a[i],a[next],b[i],tone,flip);
        facet(a[next],b[next],b[i],tone,flip);
      }else{
        facet(a[i],a[next],b[next],tone,flip);
        facet(b[next],b[i],a[i],tone,flip);
      }
    }
  }
  function cap(edge,center,shade,flip=false) {
    edge.forEach((pt,i)=>facet(pt,edge[(i+1)%edge.length],center,shade,flip));
  }
  function finish(){
    const geom=new T.BufferGeometry();
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geom.setAttribute('color',new T.Float32BufferAttribute(tint,3));
    geom.computeVertexNormals();
    const mesh=new T.Mesh(geom,material); mesh.name=name;
    return mesh;
  }
  return {bridge,cap,finish};
}

function makePartyHat(T,wood) {
  const hat=new T.Group();
  hat.name='Party hat';
  const {sin,cos,PI}=Math;
  const cone=keepsakeCarving(T,wood(0xb63d2a,{vertexColors:true}),'Vermilion cone');
  // Broad vertical planes with an oblique cut on both sides of the brim.
  // The last few millimetres form the peg concealed by the gold finial.
  const sections=[[0,88,0,.76],[7,94,1.6,.87],[16,91,2.6,.98],
    [64,71.4,8,1],[117,49.6,6,1],[164,30.2,4,.98],[187,20.4,2,.9],
    [192,15,1,.78],[210,7,0,.76]];
  let prior;
  sections.forEach(([height,r,cut,shade],k)=>{
    const ring=Array.from({length:18},(_,i)=>{
      const a=(i+.38)*PI/9;
      const f=sin(7.32*i+k*1.97),g=cos(i*3.75-k*3.1);
      const dy=cut*(.64*f+.36*g);
      const angle=a+.015*g+.012*sin(i*2.56);
      const d=r-.41*dy+.88*sin(i*1.42)+.52*g;
      return [1.0042*d*sin(angle)+1.4*height/210,height+dy,d*cos(angle)*.986];
    });
    if(!prior)cone.cap(ring,[0,0,0],.7,true);
    else cone.bridge(prior,ring,k,shade);
    prior=ring;
  });
  cone.cap(prior,[1.4,210,0],.76);
  hat.add(cone.finish());

  const gold=keepsakeCarving(T,wood(0xf3af49,{vertexColors:true}),'Gilt star');
  // The points are cut down at three different angles. The bevel continues
  // round the re-entrant corners so the star reads the same from the back.
  const corners=Array.from({length:10},(_,i)=>{
    const a=PI*i/5+.094;
    const r=(i%2?33.6:70.4)+.79*sin(i*7.22);
    return [sin(a)*r,cos(a)*r];
  });
  const rim=[];
  corners.forEach(([x,y],i)=>{
    const [ax,ay]=corners[(i+9)%10], [bx,by]=corners[(i+1)%10];
    const f=i%2?.082:.232;
    for(const t of (i%2?[0,.5,1]:[0,.24,.48,.76,1])){
      const l=f*(1-t)**2,r=f*t*t;
      rim.push([x+(ax-x)*l+(bx-x)*r,y+(ay-y)*l+(by-y)*r]);
    }
  });
  const stock=rim.map(([x,y])=>[x,y,0]);
  for(const s of [1,-1]){
    let edge=stock;
    for(const [k,[scale,d,shade]] of [[.993,13,.83],[.962,17,.98],[.867,21,1.05],[.65,22.8,1]].entries()){
      const next=rim.map(([x,y],i)=>[x*scale,y*scale,s*(d+.45*sin(6.65*i+k*1.24))]);
      gold.bridge(edge,next,k,shade,s>0);edge=next;
    }
    gold.cap(edge,[0,0,s*24.6],1,s>0);
  }
  const star=gold.finish();
  star.position.y=224;star.rotation.y=.15;
  hat.add(star);
  return hat;
}

function makeWoodHeart(T,wood){
  const heart=new T.Group();
  heart.name='Heart';
  // One closed outline, shared by both faces. Each successive contour
  // rounds into a single dome, so the notch ends at the rim.
  const half=[
    [0,76],[5,79],[12,88],[22,99],[33,107],[45,112],[57,114],
    [69,112.8],[81,108],[93,100],[103,89],[110,75],[114,59],
    [113.5,43],[110,27],[103,11],[94,-5],[82,-22],[68,-39],
    [53,-56],[38,-72],[24,-87],[12,-101],[5,-110],[0,-114]
  ];
  const rim=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
  const n=rim.length,points=[],tri=[],tones=[];
  const centerY=12;
  function vertex(x,y,z,shade){
    tones.push(shade,shade,shade);
    points.push(x,y,z);
    return points.length/3-1;
  }
  const edge=rim.map(([x,y])=>vertex(x,y,0,.83));
  for(const sign of [1,-1]){
    const face=(i,j,k)=>sign===1?tri.push(i,j,k):tri.push(i,k,j);
    let previous=edge;
    for(const [row,angle] of [10,21,34,48,62,76].entries()){
      const a=angle*Math.PI/180,s=Math.cos(a);
      const u=Math.max(0,(s-.28)/.72),shape=u*u*(3-2*u);
      const ring=rim.map(([x,y],i)=>{
        // Slightly stagger neighbouring cuts away from the outer contour.
        const [nx,ny]=rim[(i+1)%n],shift=row%2?.42:.03;
        x+=(nx-x)*shift;y+=(ny-y)*shift-centerY;
        const r=Math.hypot(x,y),scale=s*(shape+(1-shape)*93/r);
        return vertex(x*scale,centerY+y*scale,sign*45*Math.sin(a),.83+.17*Math.sin(a));
      });
      for(let i=0;i<n;i++){
        const j=(i+1)%n;
        face(previous[i],ring[i],previous[j]);
        face(previous[j],ring[i],ring[j]);
      }
      previous=ring;
    }
    const pole=vertex(0,centerY,sign*45,1);
    for(let i=0;i<n;i++)face(previous[i],pole,previous[(i+1)%n]);
  }
  const shell=new T.BufferGeometry();
  shell.setAttribute('position',new T.Float32BufferAttribute(points,3));
  shell.setAttribute('color',new T.Float32BufferAttribute(tones,3));
  shell.setIndex(tri);shell.computeVertexNormals();
  // Bake the shared normals into triangle corners. Keep shallow facets
  // at the edges while letting light pass uninterrupted across the centre.
  const g=shell.toNonIndexed(),smooth=g.attributes.normal.clone();
  g.computeVertexNormals();
  const {position,normal}=g.attributes,flat=new T.Vector3(),soft=new T.Vector3();
  for(let i=0;i<normal.count;i++){
    const weight=.22*Math.min(1,Math.abs(position.getX(i))/44);
    soft.fromBufferAttribute(smooth,i).lerp(flat.fromBufferAttribute(normal,i),weight).normalize();
    normal.setXYZ(i,soft.x,soft.y,soft.z);
  }
  const carving=new T.Mesh(g,wood(0xc14433,{vertexColors:true}));
  carving.name='Carved red heart';
  heart.add(carving);
  return heart;
}

// A single sleeve from shoulder to wrist. A ring slides through the bend
// at the elbow with its neighbours, keeping normals and colour continuous.
function makeSleeve(T,material,parent){
  const V=(...v)=>new T.Vector3(...v);
  const n=18, profile=[
    [-.30,13],[-.24,30],[-.13,43],[0,49],[.18,52],[.39,52],
    [.56,51],[.71,51],[.85,50],[1,50],[1.15,49],[1.29,49],
    [1.44,48],[1.60,47],[1.76,46],[1.91,45],[2,43],[2.06,37],[2.09,29]
  ];
  const grid=new T.BufferGeometry(),tri=[],rings=profile.length;
  const xyz=new T.BufferAttribute(new Float32Array(rings*n*3),3);
  grid.setAttribute('position',xyz);
  for(let j=1;j<rings;j++)for(let i=0;i<n;i++){
    const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;
    tri.push(a,b,a+n,b,b+n,a+n);
  }
  const end=(rings-1)*n;
  for(let i=1;i<n-1;i++)tri.push(0,i+1,i,end,end+i,end+i+1);
  grid.setIndex(tri);
  const g=new T.BufferGeometry();
  const dynamic=()=>new T.BufferAttribute(new Float32Array(tri.length*3),3).setUsage(T.DynamicDrawUsage);
  const pos=dynamic(),normal=dynamic();
  g.setAttribute('position',pos);g.setAttribute('normal',normal);
  const mesh=new T.Mesh(g,material);parent.add(mesh);
  mesh.name='Continuous sleeve';
  g.boundingSphere=new T.Sphere(V(0,490,10),438);
  const centre=V(),tangent=V(),u=V(),v=V(),radial=V();
  const initial=V(),down=V(0,-1,0),q=new T.Quaternion(),a=V(),b=V();
  const ringsUV=profile.map(([,radius],j)=>Array.from({length:n},(_,i)=>{
    const angle=(i+.07*Math.sin(1.8*j+.24*i))*Math.PI*2/n;
    const r=radius*(1+.009*Math.sin(4*i+1.8*j));
    return [r*Math.cos(angle),r*Math.sin(angle)];
  }));
  return function pose(shoulder,elbow,wrist){
    a.subVectors(elbow,shoulder).normalize();b.subVectors(wrist,elbow).normalize();
    initial.set(1,0,0).applyQuaternion(q.setFromUnitVectors(down,a));
    for(let j=0;j<rings;j++){
      const offset=profile[j][0]-1;
      // Quadratic fillet between the two bones. The full round section
      // at the elbow keeps the silhouette even when a hand is raised.
      const h=.78,t=Math.max(0,Math.min(1,(offset+h)/(2*h)));
      if(offset<=-h)centre.copy(elbow).addScaledVector(a,offset*120);
      else if(offset>=h)centre.copy(elbow).addScaledVector(b,offset*98);
      else centre.copy(elbow).addScaledVector(a,-h*120*(1-t)**2).addScaledVector(b,h*98*t*t);
      tangent.copy(a).multiplyScalar(120*(1-t)).addScaledVector(b,98*t).normalize();
      u.copy(initial).applyQuaternion(q.setFromUnitVectors(a,tangent));
      v.crossVectors(tangent,u);
      for(let i=0;i<n;i++){
        const [x,y]=ringsUV[j][i];
        radial.copy(centre).addScaledVector(u,x).addScaledVector(v,y);
        xyz.setXYZ(j*n+i,radial.x,radial.y,radial.z);
      }
    }
    grid.computeVertexNormals();
    for(let i=0;i<tri.length;i++){
      pos.copyAt(i,xyz,tri[i]);normal.copyAt(i,grid.attributes.normal,tri[i]);
    }
    pos.needsUpdate=normal.needsUpdate=true;
  };
}
// A jointed carving. Dimensions here use the same scale as the wooden
// portrait, with the origin on the soles and the heart facing local +Z.
/* @include wanderer */

// The original fold and all its interactions remain independent of this layer.
function makeTreasure(){
  const card=document.querySelector('#card');
  const treasure=document.createElement('button');
  treasure.id='yellow-gift';treasure.type='button';treasure.hidden=true;
  treasure.setAttribute('aria-label','轻触黄色礼盒');
  treasure.innerHTML=`<svg viewBox="0 0 124 130" aria-hidden="true">
    <path class="door-light" d="M34 125V81a28 28 0 1 1 56 0v44Z"/>
    <g class="door-leaf">
      <path d="M34 125Q33 107 34 82C33 45 89 42 90 81L91 125Q62 123 34 125Z" fill="#ffbb78" fill-opacity=".6" stroke="#ac4a30" stroke-width="8" stroke-linejoin="round"/>
      <path d="M34 125Q33 108 34 81C34 45 87 43 90 81L91 124Q60 123 34 125Z" fill="none" stroke="#ffefc2" stroke-width="4.5"/>
      <ellipse cx="76" cy="98" rx="5.5" ry="6" fill="#fff3cd" stroke="#b25a3b" stroke-width="2.5"/>
    </g></svg>`;
  document.body.append(treasure);
  const stage=document.createElement('section');
  stage.hidden=true;stage.id='storybook';stage.role='region';stage.setAttribute('aria-label','贺卡里的世界');
  stage.innerHTML=`<canvas class="dream" tabindex="0" aria-label="用方向键行走，拖动转动视角，轻按空格跳跃，长按并移动鼠标选落点，E 互动，Esc 取消选点或返回贺卡"></canvas>
    <div class="vignette"></div>
    <button class="story-back" aria-label="返回贺卡"></button>
    <button class="story-skip" aria-label="跳过"><svg viewBox="0 0 36 36" aria-hidden="true" fill="none"><path d="M10.4 10.2Q10.1 18 10.4 25.8L22 18Z M25.3 10.4Q25 17 25.3 25.6"/></svg></button>
    <button class="story-view" aria-label="视角回正"></button>
    <div class="stick" aria-hidden="true"><i></i></div>
    <div class="story-tip" aria-live="polite"></div>
    <button class="story-jump" type="button" aria-label="跳跃" aria-describedby="jump-hint" hidden>
      <span id="jump-hint" class="paper-hint" lang="en">Press and hold to choose where to jump.</span>
      <svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9.4 25.5C10.5 17.4 14.6 11.8 23.7 11.2M18.3 7.6L24.4 11L20.6 17.2"/>
        <path d="M16.9 24.5L14.6 27.1M10.8 17.6L8.2 19.8" stroke-width="1.4"/>
        <path d="M23.9 20Q24.3 23.1 27.3 23.6Q24.4 24.4 24 27.1Q23.5 24.3 20.5 23.6Q23.2 23.1 23.9 20Z" fill="#ffb33f" stroke="#e99935" stroke-width="1.1"/>
      </svg>
    </button>
    <div class="story-options">
      <button class="story-down" aria-label="爬下去" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4V20M5 13L12 20L19 13"/></svg></button>
      <button class="story-do" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z" fill="#f7ae3b" stroke="#f0a43c"/></svg></button></div>`;
  document.body.append(stage);
  const select=s=>stage.querySelector(s);
  const movie=select('.dream'),go=select('.story-do'),tip=select('.story-tip');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let world,started=false,armed=false,locked=[],timer=0;
  function updateGate(){
    const layer=card.querySelector('[data-part="gold-parcel"]');
    if(card.dataset.state!=='open'||!layer){
      treasure.hidden=true;armed=false;treasure.className='';treasure.setAttribute('aria-label','轻触黄色礼盒');
      return;
    }
    // The last pose is orthographic. Read the live paper bounds so the
    // ink stays registered at every aspect ratio, including after rotation.
    const rect=layer.getBoundingClientRect(),s=rect.width/144;
    const x=rect.left+64*s,y=rect.top+52*s;
    Object.assign(treasure.style,{left:x+'px',top:y+'px',width:Math.max(44,124*s)+'px',
      height:Math.max(44,130*s)+'px'});
    treasure.style.setProperty('--ink',124*s+'px');
    treasure.style.setProperty('--offset',-2*s+'px');
    treasure.hidden=false;
  }
  new MutationObserver(updateGate).observe(card,{attributeFilter:['data-state']});
  addEventListener('resize',()=>requestAnimationFrame(updateGate));updateGate();
  function exit(){
    if(!started)return;
    clearTimeout(timer);started=false;
    if(world)world.stop();
    select('.story-down').hidden=true;
    for(const el of locked)el.inert=false;locked=[];
    stage.hidden=true;stage.classList.remove('has-picture');stage.removeAttribute('data-part');document.body.classList.remove('story-playing','soft-entry');
    sound.title=sound.getAttribute('aria-pressed')==='true'?'关闭音乐':'开启音乐';
    treasure.classList.remove('unfold');treasure.focus({preventScroll:true});
  }
  select('.story-back').onclick=exit;
  stage.addEventListener('animationend',e=>{
    if(e.target===stage&&e.animationName==='paperDissolve')document.body.classList.remove('soft-entry');
  });
  document.addEventListener('keydown',e=>{
    if(started&&e.key==='Escape'){exit();e.preventDefault()}
  });
  treasure.onclick=()=>{
    if(!armed){
      exploration.dismiss();
      armed=true;treasure.classList.add('drawn');treasure.setAttribute('aria-label','推开小门，走进贺卡');
      return;
    }
    if(started)return;
    started=true;
    treasure.classList.add('unfold');
    for(const el of document.querySelectorAll('body>button:not(#sound),#wooden-boy')){
      if(!el.inert){el.inert=true;locked.push(el)}
    }
    stage.dataset.part='entry';stage.hidden=false;go.hidden=true;tip.hidden=true;
    document.body.classList.add('story-playing','soft-entry');sound.removeAttribute('title');movie.focus({preventScroll:true});
    timer=setTimeout(()=>{
      if(!started)return;
      try{
        world??=insideCard(THREE,stage,exit,reduced);
        world.start();
      }catch(err){
        console.error(err);document.body.classList.remove('soft-entry');stage.dataset.part='error';tip.hidden=false;
        tip.textContent='立体场景暂时无法打开，请使用支持 WebGL 的浏览器。';
      }
    },reduced.matches?0:610);
  };
}

// Ten belongings turning very slowly in the dark. The radial frame of
// each object keeps its long side tangent to the shaft and the centre clear.
function makeLostThings(T,S,parent){
  const {mesh,group,mat,texture,block,tube}=S;
  const {sin,cos,PI}=Math, tau=2*PI;
  const floating=[];
  function hang(y,azimuth,radius,bank,roll,speed,size=1){
    const pivot=group(parent,sin(azimuth)*radius,y,cos(azimuth)*radius);
    const body=group(pivot);
    body.scale.setScalar(size);
    floating.push({pivot,body,y,azimuth,radius,bank,roll,speed,phase:y*2.14});
    return body;
  }
  const brass=mat(0xac8451,{metalness:.32,roughness:.46});
  const darkBrass=mat(0x745535,{metalness:.27,roughness:.53});
  const pewter=mat(0xbcc3cd,{metalness:.35,roughness:.32,side:T.DoubleSide});
  const bone=mat(0xd4cfc0,{roughness:.27,side:T.DoubleSide});
  const cobalt=mat(0x42566e,{roughness:.32});
  const oak=mat(0x735040,{roughness:.64});
  const walnut=mat(0x49332e);
  function turned(p,m,profile,n=36,x=0,y=0,z=0){
    return mesh(p,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n),m,x,y,z);
  }
  function hoop(p,m,r,thickness,x,y,z,flat=false){
    const o=mesh(p,new T.TorusGeometry(r,thickness,7,40),m,x,y,z);
    if(flat)o.rotation.x=PI/2;
    return o;
  }
  let seed=587;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  function scuff(c,w,h){
    for(let i=0;i<1700;i++){
      c.fillStyle=i%2?'rgba(255,234,197,.088)':'rgba(22,13,9,.086)';
      c.fillRect(rand()*w,rand()*h,rand()*1.7,rand()*1.2);
    }
  }

  // Hardbacks with overhanging boards, a rounded spine, raised bands,
  // gilt tooling, and fine deckled page edges.
  const pages=mat(0xcabd9f);
  function book(p,color,bleached){
    const hide=mat(color);
    block(p,pages,.028,0,0,1.07,1.55,.24,.016);
    for(const s of [-1,1])block(p,hide,0,0,s*.143,1.2,1.64,.056,.025);
    const edge=texture(64,128,(c,w,h)=>{
      c.fillStyle='#c8ba9f';c.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=1+rand()*3){
        c.fillStyle='rgba(85,49,27,'+(.06+.21*rand())+')';c.fillRect(x,0,1,h);
      }
    });
    mesh(p,new T.PlaneGeometry(.239,1.545),edge,.565,0,0).rotation.y=PI/2;
    const spine=turned(p,hide,[[0,-.82],[.14,-.82],[.17,-.8],[.17,.8],[.14,.82],[0,.82]],18,-.535);
    spine.scale.x=.7;
    for(const y of [-.69,-.59,.34,.64]){
      const band=turned(p,darkBrass,[[.168,y-.018],[.182,y-.01],[.182,y+.01],[.168,y+.018]],18,-.535);
      band.scale.x=.72;
    }
    const cover=texture(256,352,(c,w,h)=>{
      c.fillStyle=color;c.fillRect(0,0,w,h);
      const g=c.createLinearGradient(0,0,w,0);
      for(const [f,a] of [[0,.65],[.039,0],[.072,.77],[.1,0],[.9,0],[1,.52]]){
        g.addColorStop(f,'rgba(17,12,12,'+a+')');
      }
      c.fillStyle=g;c.fillRect(0,0,w,h);
      c.strokeStyle=bleached;c.globalAlpha=.74;
      for(const inset of [0,6]){
        c.lineWidth=inset?1:2;c.strokeRect(34+inset,18+inset,204-2*inset,316-2*inset);
      }
      c.save();c.translate(136,158);
      for(let k=0;k<4;k++){
        c.beginPath();c.ellipse(0,0,30,47,PI*k/4,0,tau);c.stroke();
      }
      c.restore();
      for(const x of [43,229])for(const y of [27,325]){
        c.save();c.translate(x,y);c.scale(x>100?-1:1,y>100?-1:1);
        c.beginPath();c.moveTo(0,30);c.bezierCurveTo(16,17,0,-3,30,0);
        c.quadraticCurveTo(23,23,0,30);c.stroke();c.restore();
      }
      c.globalAlpha=1;scuff(c,w,h);
    });
    mesh(p,new T.PlaneGeometry(1.164,1.595),cover,0,0,.172);
    block(p,mat(0x734444),.18,-.83,0,.09,.22,.01,0).rotation.z=.14;
  }

  // The blade is an actual cupped surface, with the edge rolled
  // separately to catch a fine reflection at an oblique angle.
  function spoon(p){
    const bowl=new T.SphereGeometry(1,40,12,0,tau,PI/2,PI/2);
    const base=mesh(p,bowl,pewter,0,.72,0);
    base.scale.set(.35,.15,.505);base.rotation.x=PI/2;
    hoop(p,pewter,.349,.015,0,.72,0).scale.y=1.45;
    const handle=new T.Shape();
    handle.moveTo(.088,.25);
    handle.bezierCurveTo(.053,-.16,.056,-.63,.129,-.865);
    handle.bezierCurveTo(.176,-1.044,.114,-1.186,0,-1.186);
    handle.bezierCurveTo(-.114,-1.186,-.176,-1.044,-.129,-.865);
    handle.bezierCurveTo(-.056,-.63,-.053,-.16,-.088,.25);
    handle.closePath();
    mesh(p,new T.ExtrudeGeometry(handle,{depth:.035,bevelSize:.015,bevelThickness:.016,bevelSegments:3}),pewter,0,0,-.02);
    const silver=mat(0x787f8b,{metalness:.32,roughness:.36});
    for(const s of [-1,1])tube(p,silver,[[0,-1.114,.033],[s*.086,-1.017,.033],
      [s*.062,-.8,.033],[s*.038,-.59,.033],[s*.029,.1,.033]],.008);
  }

  function cup(p){
    turned(p,bone,[[0,-.43],[.22,-.43],[.25,-.44],[.26,-.39],[.236,-.32],
      [.37,-.26],[.495,-.135],[.56,.02],[.602,.22],[.622,.35],[.65,.413],
      [.61,.414],[.575,.33],[.541,.13],[.481,-.055],[.398,-.16],[.26,-.246],[0,-.269]],56);
    hoop(p,brass,.63,.018,0,.417,0,true);
    hoop(p,cobalt,.607,.018,0,.243,0,true);
    hoop(p,cobalt,.599,.01,0,.2,0,true);
    hoop(p,cobalt,.25,.013,0,-.407,0,true);
    tube(p,bone,[[.58,.24,0],[.784,.355,0],[.94,.331,0],[.974,.149,0],
      [.871,-.015,0],[.657,-.098,0],[.487,-.192,0]],.056);
    tube(p,brass,[[.632,.279,.043],[.78,.352,.055],[.94,.335,.054],[.97,.154,.057],
      [.895,.012,.051]],.009);
    // The scallops lie on the porcelain, not across the mouth.
    const points=[];
    for(let i=0;i<64;i++){
      const a=i*tau/64,y=.082+.059*cos(8*a),r=.545+y*.228;
      points.push([sin(a)*r,y,cos(a)*r]);
    }
    tube(p,cobalt,points,.012,true);
  }
  function saucer(p){
    turned(p,bone,[[0,-.084],[.36,-.084],[.37,-.103],[.422,-.103],[.417,-.071],
      [.65,-.034],[.806,.041],[.847,.091],[.84,.12],[.801,.102],[.654,.027],
      [.37,-.016],[.31,-.014],[.288,-.038],[0,-.038]],48);
    hoop(p,cobalt,.757,.016,0,.084,0,true);
    hoop(p,brass,.838,.011,0,.12,0,true);
    hoop(p,cobalt,.36,.009,0,-.012,0,true);
  }

  function portrait(p){
    // A tiny original sepia landscape under nested, mitred brass moulding.
    const print=texture(288,416,(c,w,h)=>{
      const sky=c.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,'#3f4750');sky.addColorStop(.62,'#b59a7f');sky.addColorStop(1,'#665f57');
      c.fillStyle=sky;c.fillRect(0,0,w,h);
      c.fillStyle='#cdb798';c.beginPath();c.arc(186,104,38,0,tau);c.fill();
      for(let j=0;j<4;j++){
        c.fillStyle=['#817267','#655e59','#4e4d4a','#343b3e'][j];
        c.beginPath();c.moveTo(0,h);
        for(let x=0;x<=w;x+=2)c.lineTo(x,201+j*43+31*sin(x*.017+2*j)+14*cos(x*.041+j));
        c.lineTo(w,h);c.fill();
      }
      for(let i=0;i<14;i++){
        const x=rand()*w,y=330+40*rand(),height=44+102*rand();
        c.fillStyle='#32393b';
        for(let j=0;j<5;j++){
          c.beginPath();c.moveTo(x,y-height+j*height*.15);c.lineTo(x-6-3*j,y-height*.6+j*height*.15);
          c.lineTo(x+6+3*j,y-height*.6+j*height*.15);c.fill();
        }
      }
      scuff(c,w,h);
    });
    block(p,walnut,0,0,0,1.37,2.08,.113);
    mesh(p,new T.PlaneGeometry(1.11,1.82),print,0,0,.058);
    for(const [w,h,d,z,m] of [[1.39,2.1,.037,.02,darkBrass],[1.32,2.03,.063,.065,brass],
      [1.21,1.92,.028,.081,darkBrass],[1.148,1.858,.019,.093,brass]]){
      const x=w/2,y=h/2;
      const path=new T.Shape();
      path.moveTo(-x,-y);path.lineTo(x,-y);path.lineTo(x,y);path.lineTo(-x,y);path.closePath();
      const hole=new T.Path();
      hole.moveTo(-x+d,-y+d);hole.lineTo(-x+d,y-d);hole.lineTo(x-d,y-d);
      hole.lineTo(x-d,-y+d);hole.closePath();path.holes.push(hole);
      mesh(p,new T.ExtrudeGeometry(path,{depth:d*.52,bevelSize:d*.55,
        bevelThickness:d*.72,bevelSegments:3}),m,0,0,z);
    }
    hoop(p,darkBrass,.102,.023,0,1.09,0);
  }

  function key(p){
    // Bow, turned barrel and a two-notch bit.
    hoop(p,brass,.332,.059,0,.685,0).scale.x=1.144;
    hoop(p,darkBrass,.26,.021,0,.685,0).scale.x=1.145;
    turned(p,brass,[[0,-1.048],[.06,-1.048],[.091,-1.01],[.091,-.97],[.071,-.958],
      [.071,-.542],[.081,-.527],[.081,.035],[.118,.097],[.118,.142],[.077,.169],
      [.077,.247],[.137,.265],[.137,.307],[.069,.357],[0,.357]],24);
    for(const y of [-.558,.055,.23])hoop(p,darkBrass,.089,.013,0,y,0,true);
    block(p,brass,.18,-.782,0,.27,.313,.102,.012);
    block(p,brass,.331,-.914,0,.18,.085,.102,.013);
    block(p,brass,.322,-.673,0,.145,.091,.102,.012);
    block(p,darkBrass,.215,-.777,0,.037,.309,.111,.012);
  }

  function chair(p){
    const seat=turned(p,oak,[[0,-.104],[.52,-.104],[.588,-.075],[.621,.008],[.6,.052],
      [.41,.049],[.24,.03],[0,.029]],36);
    seat.scale.set(1.055,1,.93);
    hoop(p,walnut,.585,.018,0,-.068,0,true).scale.set(1.055,.93,1);
    for(const x of [-1,1])for(const z of [-1,1]){
      const leg=turned(p,oak,[[0,-1.02],[.046,-1.02],[.063,-.992],[.046,-.908],[.054,-.64],
        [.079,-.546],[.055,-.505],[.054,-.31],[.075,-.249],[.073,-.197],[.057,-.165],[.063,0]],12,x*.343,-.04,z*.31);
      leg.rotation.set(-z*.131,0,x*.159);
    }
    const loop=[[-.45,-.04,-.31],[-.532,.42,-.4],[-.552,.903,-.489],[-.438,1.18,-.54],
      [0,1.302,-.585],[.438,1.18,-.54],[.552,.903,-.489],[.532,.42,-.4],[.45,-.04,-.31]];
    tube(p,oak,loop,.067);
    for(let j=-2;j<=2;j++){
      const h=1.298-j*j*.019;
      tube(p,oak,[[j*.142,0,-.391],[j*.15,.61,-.486],[j*.17,h,-.564]],.026);
    }
    for(const s of [-1,1]){
      block(p,walnut,s*.431,-.601,0,.051,.051,.795,.018);
      block(p,walnut,0,-.564,s*.382,.882,.056,.056,.02);
    }
  }

  // Bend the sheet on an arc-length parameter so both ends retain their
  // paper thickness and the handwritten strokes follow the curl.
  function letter(p,dir){
    const stock=texture(256,360,(c,w,h)=>{
      c.fillStyle='#c9b795';c.fillRect(0,0,w,h);
      const edge=c.createLinearGradient(0,0,0,h);
      edge.addColorStop(0,'#7846273b');edge.addColorStop(.18,'#78462700');
      edge.addColorStop(.84,'#78462700');edge.addColorStop(1,'#78462730');
      c.fillStyle=edge;c.fillRect(0,0,w,h);
      c.strokeStyle='#594135bd';c.lineWidth=1.48;
      for(let row=0;row<13;row++){
        const y=46+21*row,stop=row===0?104:row===12?218:196+rand()*38;
        let x=row===12?132:26;
        while(x<stop){
          c.beginPath();c.moveTo(x,y);
          for(let i=0,k=3+rand()*5;i<k;i++){
            c.bezierCurveTo(x+12,y-rand()*18,x-4,y+5,x+5,y+rand()*3);x+=5;
          }
          c.stroke();x+=5+rand()*6;
        }
      }
      scuff(c,w,h);
    });
    const plane=new T.PlaneGeometry(1.06,1.54,8,36),a=plane.getAttribute('position');
    for(let i=0;i<a.count;i++){
      const x=a.getX(i),y=a.getY(i),d=Math.abs(y)/.77;
      a.setXYZ(i,x,y*(1-.112*d**6),dir*(.058*cos(y*6.4)+.18*Math.sign(y)*d**5+.065*x*y));
    }
    plane.computeVertexNormals();mesh(p,plane,stock);
  }

  book(hang(76.3,-1.09,3.19,-1.2,-1.41,.089,.85),'#34415a','#be9e68');
  spoon(hang(69.3,1.71,3.11,-.99,1.34,-.115,.92));
  letter(hang(61.7,-2.68,3.19,-1.24,-.83,.09,.85),1);
  cup(hang(54.8,-1.36,3.06,.65,.27,-.092));
  portrait(hang(49.6,2.27,3.23,-1.18,1.66,.079,.81));
  saucer(hang(41.9,1.28,3.08,-.55,-.36,-.127,.65));
  key(hang(36,-1.66,3.08,-1.15,1.58,.083,.98));
  book(hang(29.7,1.8,3.18,-.81,1.22,-.109,.83),'#623f3c','#b38055');
  chair(hang(20.3,-2.07,3.37,.65,-.56,.108,.76));
  letter(hang(14.3,2.51,2.95,-1.18,-1.6,-.09,.73),-1);
  return function update(t,heroY){
    for(const {pivot,body,y,azimuth,radius,bank,roll,speed,phase} of floating){
      pivot.visible=y<heroY+10&&y>heroY-39;
      if(!pivot.visible)continue;
      const a=azimuth+.044*sin(t*.23+phase),r=radius+.055*cos(t*.49+phase);
      pivot.position.set(sin(a)*r,y+.119*cos(t*.52+phase),cos(a)*r);
      pivot.rotation.y=a;
      const spin=phase+speed*t;
      body.rotation.set(bank+.27*sin(spin*1.4),.136*cos(spin*.93),roll+.27*sin(spin*1.67),'YXZ');
    }
  };
}

// A single hollow connecting the entrance to the stone threshold.
// All heights in this scene are measured from the tops of the paving stones.
function makeFallingWorld(T,S){
  const {sin,cos,PI,exp,pow}=Math, tau=2*PI;
  const {V,ink,mesh,mat,shade,put}=S;
  const root=new T.Group(), duration=11.25, centerZ=14.74;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=(a,b,x)=>{const v=clamp((x-a)/(b-a));return v*v*(3-2*v)};
  const mix=(a,b,p)=>a+(b-a)*p;
  let seed=127;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const objects=makeLostThings(T,S,root);
  // Scumble thin, broken layers of chalk around the shaft. The strokes
  // wrap at the paper edges, avoiding a visible seam on the curved wall.
  const earth=ink(1024,1024,(c,w,h)=>{
    c.fillStyle='#a69bb8';c.fillRect(0,0,w,h);
    const chalk=['#616191','#747baf','#7e688f','#b9819f','#bcbddf','#c4d3e7','#ecbcb8','#665987'];
    c.lineCap='round';
    for(let i=0;i<1730;i++){
      const x=rand()*w,y=rand()*h;
      const r=i<154?72+rand()*146:i<680?18+rand()*69:5+rand()*30;
      const a=.53*sin(tau*x/w+1.5*cos(y*tau/h))+.61*cos(y*tau/h)+.4*(rand()-.5);
      const hue=chalk[Math.floor(rand()*chalk.length)];
      const ratio=i<154?.53:.08+.31*rand();
      const lines=Array.from({length:i<154?13:4},()=>[rand(),rand(),rand(),rand(),rand()]);
      for(const dx of [0,x<r?w:x>w-r?-w:0].slice(0,x<r||x>w-r?2:1)){
        for(const dy of [0,y<r?h:y>h-r?-h:0].slice(0,y<r||y>h-r?2:1)){
          c.save();c.translate(x+dx,y+dy);c.rotate(a);c.scale(1,ratio);
          const g=c.createRadialGradient(0,0,0,0,0,r);
          g.addColorStop(0,hue+'a2');g.addColorStop(.62,hue+'57');g.addColorStop(1,hue+'00');
          c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);
          for(const [sx,sy,ex,ey,size] of lines){
            const v=(sy-.5)*r*1.32;
            c.lineWidth=1+r*size*.1;c.strokeStyle=hue+(i<154?'44':'69');
            c.beginPath();c.moveTo(-sx*r*.8,v);c.quadraticCurveTo(0,v-r*.4,ex*r*.8,v+(.5-ey)*r*.51);c.stroke();
          }
          c.restore();
        }
      }
    }
  });
  earth.wrapS=earth.wrapT=T.RepeatWrapping;
  const rock=mat(0xa79bbc,{map:earth,vertexColors:true,side:T.DoubleSide,roughness:1});
  const pos=[],uv=[],idx=[],tints=[],segments=124,rows=460;
  // Gradual changes in diameter are deliberately irregular. There are no
  // separate stacked rims, caps, or portals along the way.
  for(let j=0;j<=rows;j++){
    const y=-.48+j*.21,base=1-ease(3,10.8,y);
    const axisX=(1-base)*(.4*sin(.164*y)+.13*sin(.51*y));
    const axisZ=(1-base)*(.34*sin(.24*y+.7)+.18*sin(.59*y));
    for(let i=0;i<=segments;i++){
      const u=i/segments,a=u*tau;
      const strata=.4*sin(.74*y+.91*cos(a*2+y*.18)+.73*sin(y*.54))
        +.31*cos(.38*y-a+.5*sin(a*3))+.15*cos(a*5-.31*y)+.086*sin(a*11-.42*y);
      const r=mix(4.33,5.85,base)+strata+.05*sin(17*a+sin(y*2)+y*.72);
      const x=axisX+r*sin(a);
      let z=axisZ+r*cos(a);
      // Bring the shaft in over the lintel so the back of the masonry
      // never shows when the camera is looking straight down.
      const shoulder=ease(2.8,5.7,y)*(1-ease(6.5,10.3,y));
      z+=Math.max(0,-3.11-z+.06*sin(3*x+y))*shoulder;
      pos.push(x,y+.097*sin(6*a+.7*y),z);
      uv.push(u*4+.021*sin(.87*y+2*a),y*.134+.086*sin(2*a+.19*y));
      const value=(.89-.22*strata+.12*cos(a*2+.75*y)+.08*sin(.8*y))*(.24+.76*ease(0,1.62,y));
      tints.push(value,value*(1.01+.05*cos(y*.4)),value*(1.08+.12*sin(a-y*.26)));
      if(i&&j&&!(y<3.45&&z< -3.56&&Math.abs(x)<1.95)){
        const k=i+j*(segments+1);
        idx.push(k-segments-2,k-1,k,k-segments-2,k,k-segments-1);
      }
    }
  }
  const g=new T.BufferGeometry();
  for(const [key,data,size] of [['position',pos,3],['uv',uv,2],['color',tints,3]])
    g.setAttribute(key,new T.Float32BufferAttribute(data,size));
  g.setIndex(idx);g.computeVertexNormals();
  const ns=g.attributes.normal;
  for(let k=0;k<ns.count;k+=segments+1){
    const last=k+segments,v=V().fromBufferAttribute(ns,k).add(V().fromBufferAttribute(ns,last)).normalize();
    ns.setXYZ(k,...v);ns.setXYZ(last,...v);
  }
  mesh(root,g,rock);
  // Keep the interior visible only on this side of the open doorway.
  const backCut=new T.Plane(V(0,0,1),100);
  rock.clippingPlanes=[backCut];
  // Cool patches on the walls and a small travelling amber reflection
  // around the boy provide cues to relative speed without light trails.
  const pool=put(root,new T.PointLight(0xa3b8fd,6.4,17,1.65));
  const amber=put(root,new T.PointLight(0xffaa61,1.65,4,1.6));
  const low=put(root,new T.PointLight(0xffd0af,4.8,9,1.74),1.4,3.9,-.84);
  const dust=[];
  for(let i=0;i<280;i++){
    const a=rand()*tau,r=1.2+rand()*2.95;
    dust.push(sin(a)*r,rand()*91,cos(a)*r);
  }
  const dustGeo=new T.BufferGeometry();
  dustGeo.setAttribute('position',new T.Float32BufferAttribute(dust,3));
  const specks=put(root,new T.Points(dustGeo,new T.PointsMaterial({
    map:S.glowMap,size:.052,color:0xbdb6a5,transparent:true,opacity:.7,depthWrite:false
  })));
  const pebbles=[];
  const dustMat=new T.SpriteMaterial({color:0xccaf95,map:S.glowMap,depthWrite:false,transparent:true,opacity:0});
  const gritMat=new T.MeshBasicMaterial({color:0xac886a,transparent:true,depthWrite:false,opacity:0});
  const grit=new T.DodecahedronGeometry(1,0);
  for(let i=0;i<27;i++){
    const soft=i<11;
    const object=soft?put(root,new T.Sprite(dustMat)):mesh(root,grit,gritMat);
    pebbles.push({object,a:rand()*tau,height:.08+.18*rand(),speed:.58+rand()*.7,size:soft?.27+rand()*.38:.006+rand()*.009,soft});
  }
  const broad=shade(root,-.17,.004,0,1,1,.45);
  const sole=shade(root,-.17,.007,0,.95,.66,.73);
  for(const o of [broad,sole])o.material.color.set(0x130f19);
  // A short acceleration, a long terminal-speed descent, and a slight
  // increase in air resistance near the bottom. Velocity at impact is
  // nonzero. Nothing interpolates the boy to a halt above the ground.
  function travel(s){
    const drag=.48,u=clamp((s-duration+1.65)/1.65);
    return s-drag*(1-exp(-s/drag))-.34*1.65*u*u*u*(1-u*.5);
  }
  const total=travel(duration),point=V(),eye=V();
  function update(t,s,hero,camera,open=0){
    const age=s-duration,flight=age<0;
    backCut.constant=open>0?-11.43:100;
    low.intensity=4.8*(1-ease(.26,.7,open));
    const y=flight?85*(1-travel(s)/total):0;
    const launch=ease(.12,2.09,s),turn=ease(-2.08,-.14,age),upright=ease(-1.87,-.39,age);
    const portrait=1-ease(.43,1.22,camera.aspect);
    const side=mix(.29*cos(s*1.46)+.14*sin(s*.63),-.17,turn);
    const sway=mix(.29*sin(s*1.16),0,turn);
    hero.position.set(side*(1-open),y,centerZ+sway-open*5.14);
    const twist=.75*cos(s*.93)+.36*sin(s*1.45)-.24;
    // The initial turn shows the same face and heart just lifted from
    // the box, before the camera follows the figure down from above.
    const roll=ease(1.4,3.86,s);
    hero.rotation.set(mix(-.59-.38*launch,(.77+.13*cos(s*1.11))*(1-upright),roll),
      mix(-.56*(1-launch)-.14,PI+twist*(1-upright),roll),
      (.44*sin(s*1.27)+.26*cos(s*2))*(1-upright)*(.34+.66*roll),'YXZ');
    // Hold the vanishing point below the traveller until the floor is
    // readable. The lens then takes the long way down behind their shoulders.
    const pitch=mix(.59+launch*.675+.036*sin(s*.87),.326,turn);
    const orbit=mix(-.56*(1-launch)+.118*sin(s*.64)+.48*ease(-2.65,-1.38,age),.075,turn);
    const distance=mix(2.44+launch*3.44,4.2,turn)+.29*portrait;
    const fov=mix(53+launch*5,51.5,turn)+portrait*15;
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    const contact=Math.max(0,age),settle=ease(0,1.28,contact);
    // The camera follows through after the paws stop, then steadies.
    const dip=age<0?0:-.19*sin(16*contact)*exp(-6.3*contact);
    const lag=.31*ease(-.36,.02,age)*(1-ease(.02,.24,age));
    const height=y+.67+.26*turn+lag;
    point.set(side*(1-.46*turn),height+.12*settle+dip*.24,centerZ+sway-.34*turn-open*2.3);
    eye.set(side+distance*cos(pitch)*sin(orbit),height+distance*sin(pitch)+dip-.46*settle,
      centerZ+sway+distance*cos(pitch)*cos(orbit)-open*3.44);
    camera.position.copy(eye);camera.lookAt(point);
    camera.rotateZ((.043*sin(s*.88)-.058*(1-launch))*(1-turn));
    pool.position.set(1.28*sin(s*.76),y-4.85,1.75*cos(s*.7));
    pool.intensity=(8+2.8*sin(s*2.11))*(1-ease(-1.84,-.23,age));
    amber.position.set(side-.58,y+1.56,sway+.88);
    amber.intensity=mix(2.15,.62,turn)*(1-ease(.06,.56,open));
    specks.rotation.y=.026*t;
    objects(t,y);
    const proximity=1-ease(.12,8,y);
    broad.position.set(side*(1-open),.005,sway-7.39*open);
    sole.position.copy(broad.position);sole.position.y=.008;
    broad.scale.set(1.44+.43*y,.86+.24*y,1);
    broad.material.opacity=proximity*.59*(1-ease(.42,.45,open));
    sole.material.opacity=(1-ease(0,.84,y))*.94*(1-ease(.42,.45,open));
    const puff=clamp(age/.77);
    dustMat.opacity=.34*ease(0,.13,puff)*(1-ease(.13,.99,puff));gritMat.opacity=.74*(1-ease(.26,.8,puff));
    for(const {object,a,height,speed,size,soft} of pebbles){
      object.visible=age>=0&&puff<1;
      if(!object.visible)continue;
      const r=.087+speed*(1-pow(1-puff,3))*.72;
      object.position.set(-.17+r*sin(a),.021+(soft?.08+height*puff:height*4*puff*(1-puff)),.62*r*cos(a));
      object.scale.setScalar(soft?size*(.26+puff):size);
    }
    return y;
  }
  return {root,duration,centerZ,earth,update};
}

// A tier is a pleated sleeve, a scalloped icing collar and a cut paper disk.
// All positions share the same origin so the player can walk around the cake.
/* @include cake-world */

// Paper props are built at the scale of the little explorer.
function paperStudio(T){
  const {sin,cos,PI}=Math;
  const V=(...args)=>new T.Vector3(...args);
  function put(parent,o,x=0,y=0,z=0){
    parent.add(o);o.position.set(x,y,z);return o;
  }
  const group=(p,...at)=>put(p,new T.Group(),...at);
  const mesh=(p,g,m,...at)=>put(p,new T.Mesh(g,m),...at);
  const mat=(color,extra)=>new T.MeshStandardMaterial({color,roughness:1,...extra});
  const ink=(w,h,paint)=>{
    const paper=document.createElement('canvas');paper.width=w;paper.height=h;
    paint(paper.getContext('2d'),w,h);
    const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;return map;
  };
  function texture(w,h,paint){
    return mat(0xffffff,{map:ink(w,h,paint),side:T.DoubleSide});
  }
  const ball=new T.SphereGeometry(1,28,20);
  function bead(p,m,x,y,z,w,h=w,d=w){
    const o=mesh(p,ball,m,x,y,z);o.scale.set(w,h,d);return o;
  }
  function block(p,m,x,y,z,w,h,d,r=.035){
    if(!r)return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z);
    r=Math.min(r,w*.45,h*.45,d*.45);
    const g=new T.BoxGeometry(w,h,d,6,6,6),{position:pos,normal:n}=g.attributes;
    const ext=V(w/2-r,h/2-r,d/2-r),v=V(),q=V(),a=ext.clone().negate();
    for(let i=0;i<pos.count;i++){
      v.fromBufferAttribute(pos,i);
      // Round just the edge strip of each plane, leaving the print flat.
      for(const k of ['x','y','z'])if(v[k])v[k]=Math.sign(v[k])*(ext[k]+r*(Math.abs(v[k])/(ext[k]+r)-1/3)*1.5);
      q.copy(v).clamp(a,ext);v.sub(q);
      if(v.lengthSq()<1e-8)v.fromBufferAttribute(n,i);
      v.normalize();n.setXYZ(i,...v);q.addScaledVector(v,r);pos.setXYZ(i,...q);
    }
    return mesh(p,g,m,x,y,z);
  }
  function tube(p,m,pts,r,closed=false){
    return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a)),closed),Math.max(26,pts.length*5),r,7,closed),m);
  }
  const glowMap=ink(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    [[0,1],[.19,.75],[.41,.42],[.7,.115],[1,0]].forEach(([t,a])=>g.addColorStop(t,'rgba(255,255,255,'+a+')'));
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  function glow(p,x,y,z,color,size,opacity){
    const s=put(p,new T.Sprite(new T.SpriteMaterial({map:glowMap,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);
    s.scale.set(size,size,1);return s;
  }
  function shade(p,x,y,z,w,d,opacity=.36){
    const m=new T.MeshBasicMaterial({color:0x702345,map:glowMap,transparent:true,depthWrite:false,opacity});
    const o=mesh(p,new T.PlaneGeometry(w,d),m,x,y,z);o.rotation.x=-PI/2;return o;
  }
  function confetti(p,count,bounds){
    const g=new T.PlaneGeometry(1,1),m=mat(0xffffff,{side:T.DoubleSide,emissive:0x38262b});
    const pieces=new T.InstancedMesh(g,m,count),obj=new T.Object3D();
    const palette=[0xff769a,0xffcf66,0xff8c62,0x9ed9fa,0xfffbf2,0xd6abef,0x7ecccc];
    const bits=Array.from({length:count},(_,i)=>{
      pieces.setColorAt(i,new T.Color(palette[i%palette.length]));
      return [Math.random()-.5,Math.random(),Math.random()-.5,Math.random()*7,.4+Math.random()*.65];
    });
    pieces.frustumCulled=false;p.add(pieces);
    return (t,amount=1)=>{
      for(const [i,[x,y,z,a,s]] of bits.entries()){
        const v=((y+.057*t*s)%1);
        obj.position.set(x*bounds[0]+.46*sin(a+t*1.3),bounds[1]*(1-v),z*bounds[2]+.5*cos(a+t));
        obj.rotation.set(a+t*s,.7*sin(t+a),a*.8+t*s*.67);
        const size=s*.18*amount*Math.min(1,v*10,(1-v)*10);
        obj.scale.set(size,size*1.56,size);obj.updateMatrix();pieces.setMatrixAt(i,obj.matrix);
      }
    };
  }
  return {V,put,group,mesh,mat,ink,texture,block,bead,tube,glow,glowMap,shade,confetti};
}
function makePresents(T,S,scene){
  const {sin,cos,PI}=Math, tau=PI*2;
  const {V,group,mesh,mat,ink,texture,block,bead,tube,glow,shade,confetti}=S;
  const room=group(scene), cake={x:0,z:-2.5,r:4.65},dessert=makeBirthdayCake(T);
  room.add(dessert.root);dessert.root.position.set(cake.x,.028,cake.z);dessert.root.userData.touch='cake';
  const boxes=[
    {id:'blue',x:-8.52,z:-1.685,w:5.24,d:5.22,h:3.6,y:0,band:0x49b4f2,trim:0x9ce6ff,wrap:'#90d8ff',stripe:'#c4ecff'},
    {id:'gold',x:-8.52,z:-1.72,w:3.28,d:2.95,h:2.92,y:3.6,band:0xff8338,trim:0xffc468,wrap:'#ffda59',stripe:'#fff9b7'},
    {id:'pink',x:8.35,z:-.94,w:4.76,d:4.4,h:4.06,y:0,band:0xfff6e1,trim:0xfffcf2,wrap:'#ff97b4'}
  ];
  // The five stars, ribbon and lace corners are the very same upright
  // printed panel that's visible behind the pop-up card.
  const wallPrint=document.querySelector('[data-part="standing-page"]');
  const wall=group(room,0,0,-10.5);
  wall.scale.y=.925;
  block(wall,mat(0xba536e),0,8.5,-.16,28.8,17,.22);
  const wallMat=texture(1536,928,(c,w,h)=>{
    c.drawImage(wallPrint,19,16,888,572,0,0,w,h);
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#fff8f01e');g.addColorStop(.58,'#ffdfdf30');g.addColorStop(1,'#cd7a8b18');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  wallMat.emissive.set(0xffffff);wallMat.emissiveMap=wallMat.map;wallMat.emissiveIntensity=.12;
  mesh(wall,new T.PlaneGeometry(28.36,16.8),wallMat,0,8.4,0);
  const stars=[];
  for(let i=-2;i<=2;i++){
    stars.push(glow(wall,i*2.91,15.01-.18*i*i,.09,i%2?0xbff5ff:0xffde91,3,.52));
  }
  const floor=texture(2048,1776,(c,w,h)=>{
    const grad=c.createRadialGradient(w*.48,h*.50,30,w*.52,h*.49,1280);
    grad.addColorStop(0,'#fff3ed');grad.addColorStop(.53,'#ffdfdd');grad.addColorStop(.82,'#f8cad2');grad.addColorStop(1,'#eeaabc');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    c.strokeStyle='#c15a7e';c.lineWidth=24;c.strokeRect(0,0,w,h);
    c.strokeStyle='#fff9ea';c.lineWidth=4;c.setLineDash([16,10]);c.strokeRect(32,32,w-64,h-64);c.setLineDash([]);
    function bow(x,y,dir){
      c.save();c.translate(x,y);c.scale(dir,1);c.lineCap='round';c.strokeStyle='#db7092';c.lineWidth=10;
      c.stroke(new Path2D('M-335 0H0C-246 -158 -145 -189 0 0C176 -171 208 -135 0 0C15 30 178 40 229 100M0 0Q-30 90 -155 103'));
      c.restore();
    }
    bow(337,h-245,1);bow(w-337,h-245,-1);
    let seed=41;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<25000;i++){
      c.fillStyle=i%2?'#bc497207':'#fff9f51f';c.fillRect(rand()*w,rand()*h,rand()*5,rand()*2);
    }
    // Tiny screen-printed pieces scattered over the sheet.
    for(let i=0;i<200;i++){
      c.save();c.translate(64+rand()*(w-128),70+rand()*(h-140));c.rotate(rand()*tau);
      c.fillStyle=['#ef809d','#fffbf3','#9ed9ea','#fdc754','#e2a7d3'][i%5];
      const r=3+rand()*6;
      if(i%3)c.fillRect(-r*.55,-r,r*1.1,2.3*r);
      else{c.beginPath();c.arc(0,0,r,0,tau);c.fill()}
      c.restore();
    }
  });
  const floorPlane=mesh(room,new T.PlaneGeometry(28.8,25),floor,0,0,2);
  floorPlane.rotation.x=-PI/2;floorPlane.userData.touch='floor';
  block(room,mat(0xc6537a),0,-.11,2,28.8,.2,25);
  const doily=texture(1024,1024,(c,w)=>{
    c.translate(w/2,w/2);c.fillStyle='#fffbf3';
    c.beginPath();c.arc(0,0,456,0,tau);c.fill();
    for(let i=0;i<36;i++){
      c.beginPath();c.arc(0,-449,58,0,tau);c.fill();c.rotate(tau/36);
    }
    c.strokeStyle='#ffe1e0';c.lineWidth=4;c.beginPath();c.arc(0,0,404,0,tau);c.stroke();
    c.globalCompositeOperation='destination-out';
    for(let i=0;i<36;i++){
      for(const a of [0,1,2,3,4]){
        c.save();c.translate(0,-448);c.rotate(a*tau/5);
        c.beginPath();c.ellipse(0,13,7,11,0,0,tau);c.fill();c.restore();
      }
      for(const s of [-1,1]){c.beginPath();c.arc(34*s,-470,6,0,tau);c.fill()}
      c.rotate(tau/36);
    }
  });
  doily.alphaTest=.5;
  mesh(room,new T.PlaneGeometry(13.1,13.1),doily,0,.019,cake.z).rotation.x=-PI/2;
  shade(room,0,.009,cake.z,20,20,.45);
  shade(room,.28,.031,cake.z+.34,15.5,15.5,.64);
  // Paint a loose border and the inner folds on the strips before bending
  // them. The knot, the folded ends and the two loops have different grain.
  let brushSeed=425;
  const pigment=()=>((brushSeed=brushSeed*16807%2147483647)/2147483647);
  function stroke(c,x1,y1,x2,y2,w,col,sway=1.8){
    c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.beginPath();
    for(let i=0;i<=25;i++){
      const u=i/25;
      c[i?'lineTo':'moveTo'](x1+(x2-x1)*u+sway*(pigment()-.5),y1+(y2-y1)*u+sway*(pigment()-.5));
    }
    c.stroke();
  }
  function bloom(c,w,h,cols){
    c.save();
    for(let i=0;i<120;i++){
      const x=pigment()*w,y=pigment()*h,r=w*(.015+pigment()*.22),col=cols[i%cols.length];
      const g=c.createRadialGradient(0,0,0,0,0,r);
      g.addColorStop(0,col+'50');g.addColorStop(.68,col+'24');g.addColorStop(1,col+'00');
      c.save();c.translate(x,y);c.rotate(pigment()*.8-.13);c.scale(1,.1+.71*pigment());
      c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();
    }
    c.restore();
  }
  function fold(c,w,h,col,depth,style){
    c.fillStyle='#'+col.toString(16).padStart(6,'0');c.fillRect(0,0,w,h);
    const g=c.createLinearGradient(0,0,0,h);
    for(const [stop,tint] of [[0,depth+'c9'],[.067,'#fff7df86'],[.17,'#fff4dc1c'],[.44,depth+'19'],[.75,'#fffdf646'],[1,depth+'ab']])g.addColorStop(stop,tint);
    c.fillStyle=g;c.fillRect(0,0,w,h);
    bloom(c,w,h,['#ffffff',depth,'#ffefea']);
    for(let i=0;i<42;i++){
      const x=pigment()*w,y=pigment()*h;
      stroke(c,x,y,x+w*(.02+pigment()*.39),y+4*pigment(),.9+pigment()*3,i%2?depth+'25':'#fff6e54c');
    }
    for(const s of [0,1]){
      stroke(c,0,s*h,w,s*h,h*.071,depth+'cd');
      stroke(c,0,(s?.929:.071)*h,w,(s?.935:.065)*h,h*.025,'#fff8e7ba');
    }
    if(style==='bow'){
      stroke(c,w*.13,h*.45,w*.45,h*.27,4,depth+'67',3);
      stroke(c,w*.9,h*.5,w*.68,h*.74,5,depth+'61',3);
    }
  }
  function satin(parent,material,pts,width,axis,tail=false){
    const curve=new T.CatmullRomCurve3(pts.map(a=>V(...a))),g=new T.BufferGeometry(),v=[],tint=[],idx=[],uv=[];
    for(let i=0;i<=32;i++){
      const u=i/32,at=curve.getPoint(u),t=curve.getTangent(u),side=V(...axis);
      side.addScaledVector(t,-side.dot(t)).normalize();
      const n=t.clone().cross(side),stretch=tail?.55+.58*u:.55+.45*sin(u*PI);
      for(const [j,r] of [-1,-.88,-.52,0,.52,.88,1].entries()){
        const q=at.clone().addScaledVector(side,r*width*stretch).addScaledVector(n,(1-r*r)*.055);
        if(tail)q.addScaledVector(t,-.205*u**8*(1-Math.abs(r)));
        v.push(...q);uv.push(u,r*.5+.5);
        const a=[.63,1.2,.92,1.07,.88,1.18,.62][j];tint.push(a,a,a);
        if(i&&j){const k=i*7+j;idx.push(k-8,k-1,k,k-8,k,k-7)}
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();return mesh(parent,g,material);
  }
  function bow(parent,x,y,z,col,size,tilt){
    const g=group(parent,x,y,z);g.scale.setScalar(size);g.rotation.x=tilt;
    const dark=tilt?'#c18475':'#118bce';
    const m=texture(384,128,(c,w,h)=>fold(c,w,h,col,dark,'bow'));m.vertexColors=true;
    const knot=texture(192,184,(c,w,h)=>fold(c,w,h,col,dark));
    for(const ribbon of [m,knot]){
      ribbon.emissive.set(tilt?0xffe1ab:0x169aff);
      ribbon.emissiveIntensity=tilt?.16:.21;
    }
    for(const s of [-1,1]){
      satin(g,m,[[0,0,0],[s*.51,.18,.14],[s*1.08,.29,.15],[s*1.24,.21,.41],[s*1.07,.19,.67],[s*.56,.12,.57],[0,0,.35]],.46,[0,1,0]);
      satin(g,m,[[0,0,.13],[s*.4,-.43,.13],[s*.68,-.82,.13],[s*.88,-1.22,.26]],.31,[1,.5*s,0],true);
    }
    block(g,knot,0,0,.39,.53,.55,.57,.12);
    return g;
  }
  const goldDoor=group(room,boxes[1].x,boxes[1].y+.02,boxes[1].z+boxes[1].d/2+.055);
  goldDoor.userData.touch='gold';
  const outline=[[ -.59,0,0],[-.59,.82,0]];
  for(let i=0;i<=14;i++)outline.push([-.59*cos(i*PI/14),1.02+.59*sin(i*PI/14),0]);
  outline.push([.59,.82,0],[.59,0,0]);
  tube(goldDoor,mat(0xb46539),outline,.058);
  tube(goldDoor,mat(0xfffae5),outline.map(a=>[a[0],a[1],.038]),.041);
  bead(goldDoor,mat(0xfff5c3),.31,.71,.046,.088);
  for(const b of boxes){
    const {id,w,h,d,x,y,z}=b;
    const dark={blue:'#4069a4',gold:'#cc6933',pink:'#c4446a'}[id];
    const wash={blue:['#558fe8','#e6e7ff','#bfffff'],gold:['#ffbd57','#fdfff2','#f48928'],pink:['#ff7d97','#ffdec8','#ca4c79']}[id];
    const cover=(c,n,cap)=>{
      c.fillStyle=b.wrap;c.fillRect(0,0,n,n);
      if(b.stripe){
        c.save();c.translate(n/2,n/2);if(id==='blue')c.rotate(-.77);
        for(let k=-4;k<=4;k++){
          const py=k*137;
          c.fillStyle=b.stripe;
          c.beginPath();c.moveTo(-410,py);
          for(let j=-410;j<=410;j+=21)c.lineTo(j,py+3*pigment());
          for(let j=410;j>=-410;j-=21)c.lineTo(j,py+64+4*pigment());
          c.closePath();c.fill();
          stroke(c,-410,py+64,410,py+66,3,'#fffdf4be');
          stroke(c,-410,py,410,py,2,dark+'48');
        }
        c.restore();
      }else{
        c.fillStyle=dark+'38';c.beginPath();c.roundRect(56,36,n-110,n-93,32);c.fill();
        c.fillStyle='#ff9bb2';c.beginPath();c.roundRect(64,41,n-126,n-102,30);c.fill();
        c.strokeStyle='#fee4d3ae';c.lineWidth=3;c.stroke();
      }
      bloom(c,n,n,wash);
      const grad=c.createLinearGradient(0,0,0,n);
      grad.addColorStop(0,cap?'#fff9db66':dark+'a1');grad.addColorStop(.12,'#ffe3d303');
      grad.addColorStop(.67,'#fffaf127');grad.addColorStop(1,dark+'63');
      c.fillStyle=grad;c.fillRect(0,0,n,n);
      for(const x of [5,n-5]){
        stroke(c,x,0,x,n,10,dark+'7a');stroke(c,x<10?11:n-11,0,x<10?12:n-13,n,4,'#fff8e994');
      }
      stroke(c,0,9,n,7,cap?16:7,'#fff8dfc2');
      stroke(c,0,n-7,n,n-6,cap?18:8,dark+'bc');
    };
    const stripe=texture(512,512,(c,w)=>cover(c,w,false));
    const lid=texture(512,512,(c,w)=>cover(c,w,true));
    const gift=group(room,x,y,z);gift.userData.touch=id;b.root=gift;
    const band=texture(384,192,(c,w,h)=>fold(c,w,h,b.band,id==='pink'?'#d68b76':id==='blue'?'#148bcc':dark)),trim=mat(b.trim);
    band.emissive.set(b.band);band.emissiveIntensity=.19;
    for(const panel of [stripe,lid]){
      panel.emissive.set(0xffffff);panel.emissiveMap=panel.map;panel.emissiveIntensity=.13;
    }
    const lidH=h*.176;
    block(gift,stripe,0,(h-lidH)/2,0,w-.12,h-lidH,d-.12,.06);
    block(gift,lid,0,h-lidH*.5,0,w,lidH,d,.048);
    block(gift,mat(b.stripe||0xffb0bf),0,h-.076,0,w+.01,.052,d+.01,.017);
    const bw=w*.182;
    for(const s of [-1,1]){
      if(id!=='blue'){
        block(gift,band,0,h/2,s*(d/2+.012),bw,h,.06);
        for(const e of [-1,1])block(gift,trim,e*bw*.41,h/2,s*(d/2+.045),.026,h,.009,0);
      }
      if(id!=='pink'){
        block(gift,band,0,h*.47,s*(d/2-.02),w-.09,bw*.88,.062);
        block(gift,band,s*(w/2-.025),h*.47,0,.056,bw*.88,d-.09);
      }
    }
    block(gift,band,0,h+.011,0,bw,.035,d+.055,.014);
    if(id!=='blue')block(gift,band,0,h+.01,0,w+.025,.029,bw,.012);
    if(id==='blue')b.bow=bow(gift,0,h*.47,d/2-.025,b.band,.96,0);
    if(id==='pink')bow(gift,0,h+.12,-.62,b.band,1.35,-1.02);
    const base=id==='gold'?boxes[0].root:room;
    if(id==='gold')shade(base,x-boxes[0].x,y+.04,z-boxes[0].z,5,4.2,.46);
    else{
      shade(base,x+.18,.014,z+.16,w*2.35,d*2.35,.51);
      shade(base,x,.016,z,w*1.84,d*1.84,.4);
    }
  }
  boxes[1].root.attach(goldDoor);
  const balloons=[],cords=group(room,boxes[1].x-.04,boxes[1].y+boxes[1].h+.01,boxes[1].z-.64);
  cords.userData.touch='strings';
  for(const s of [-1,1]){
    const g=group(cords);
    const bx=s*1.43,by=s<0?2.23:1.56;
    const cord=[[0,-.04,0],[bx*.25,.75,.19],[bx*.82,by*.62,.15],[bx,by,0]];
    tube(g,mat(0xbe8995),cord,.066);
    tube(g,mat(0xfff7ec,{emissive:0x605850}),cord.map(([x,y,z])=>[x,y,z+.056]),.046);
    // Carry the actual printed highlight and the ivory margin from each
    // balloon onto its convex surface, on the front and on the reverse.
    const original=document.querySelector(s<0?'[data-part="rose-balloon"]':'[data-part="blue-balloon"]');
    const balloon=texture(320,400,(c,w,h)=>{
      c.fillStyle=s<0?'#fac2c5':'#9edfff';c.fillRect(0,0,w,h);
      c.drawImage(original,s<0?3:4,4,135,166,0,0,w,h);
    });
    balloon.emissive.set(0xffffff);balloon.emissiveMap=balloon.map;balloon.emissiveIntensity=.19;
    balloon.defines.PAPER_BALLOON=1;
    mesh(g,new T.ConeGeometry(.21,.33,16),mat(s<0?0xf28ca2:0x63c8ed),bx,by,0);
    const oval=new T.SphereGeometry(1,36,24),p=oval.attributes.position;
    for(let i=0;i<p.count;i++)oval.attributes.uv.setXY(i,.5+.452*p.getX(i),.5+.468*p.getY(i));
    const balloonMesh=mesh(g,oval,balloon,bx,by+1.34,0);
    balloonMesh.scale.set(1.16,1.46,.99);balloonMesh.rotation.y=.28;
    balloons.push(g);
  }
  const dust=confetti(room,102,[28,15,23]);
  const burst=group(scene);burst.visible=false;
  const rain=confetti(burst,96,[5,6,4]);
  let flick=0,tugTime=-25;
  function celebrate(x,y,z,t){
    burst.position.set(x,y,z);burst.visible=true;flick=t;
  }
  function update(t){
    dessert.update(t);dust(t);
    stars.forEach((s,i)=>s.material.opacity=.105+.05*sin(t*2+i));
    const elapsed=t-tugTime;
    balloons.forEach((o,i)=>o.rotation.z=.034*sin(t*1.6+i*1.91)
      +(elapsed>0?.62*sin(elapsed*5.2)*Math.exp(-elapsed*1.16):0));
    if(t<flick)burst.visible=false;
    if(burst.visible){
      const p=(t-flick)/2.8;
      if(p>1)burst.visible=false;else rain((t-flick)*5,Math.min(1,p*8,(1-p)*4));
    }
  }
  function tug(t){tugTime=t;celebrate(boxes[1].x,boxes[1].y+boxes[1].h+.03,boxes[1].z,t)}
  return {room,wall,cake,dessert,boxes,update,celebrate,floorPlane,cords,tug};
}

// Both steering and tap paths share the same footprint on each level.
function makeWalkMap(boxes,cake,lid=null){
  const pad=lid?.37:.32,cx=cake?.x??0,cz=cake?.z??0,radius=cake?cake.r+pad:0;
  const spanX=lid?lid.w/2-.16:13.7,spanZ=lid?lid.d/2-.16:0;
  const left=lid?lid.x-spanX:-13.7,right=lid?lid.x+spanX:13.7;
  const back=lid?lid.z-spanZ:-9.85,front=lid?lid.z+spanZ:13.6;
  const walls=boxes.map(({x,z,w,d})=>({
    x,z,l:x-w/2-pad,r:x+w/2+pad,b:z-d/2-pad,f:z+d/2+pad
  }));
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  const inside=(x,z,q)=>x>q.l&&x<q.r&&z>q.b&&z<q.f;
  function project(x,z,from){
    x=clamp(x,left,right);
    z=clamp(z,back,front);
    if(walls.some(q=>inside(x,z,q))){
      const p={x,z};
      return walls.flatMap(q=>[{x:q.l,z},{x:q.r,z},{x,z:q.b},{x,z:q.f}])
        .filter(a=>a.x>=left&&a.x<=right&&a.z>=back&&a.z<=front&&!walls.some(q=>inside(a.x,a.z,q)))
        .sort((a,b)=>{
          const difference=dist(a,p)-dist(b,p);
          return Math.abs(difference)>1e-8?difference:dist(a,from)-dist(b,from);
        })[0]||from;
    }
    if(Math.hypot(x-cx,z-cz)<radius){
      if(x===cx&&z===cz){x=from.x;z=from.z}
      const a=Math.atan2(x-cx,z-cz);
      return {x:cx+radius*Math.sin(a),z:cz+radius*Math.cos(a)};
    }
    return {x,z};
  }

  function move(x,z,dx,dz){
    // Project small increments onto the boundary. The normal component
    // stops there while the tangential component carries on around the cake.
    const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
    let p={x,z};
    for(let i=0;i<n;i++)p=project(p.x+dx/n,p.z+dz/n,p);
    return p;
  }

  function clear(a,b){
    const x=b.x-a.x,z=b.z-a.z;
    const t=clamp(((cx-a.x)*x+(cz-a.z)*z)/(x*x+z*z||1),0,1);
    if(Math.hypot(a.x+t*x-cx,a.z+t*z-cz)<radius-1e-7)return false;
    for(const q of walls){
      // Separating axes for a segment and a rectangle: X, Z and the
      // perpendicular to the segment. Touching a boundary is allowed.
      if(Math.max(a.x,b.x)<=q.l||Math.min(a.x,b.x)>=q.r||
         Math.max(a.z,b.z)<=q.b||Math.min(a.z,b.z)>=q.f)continue;
      if(Math.abs((q.x-a.x)*z-(q.z-a.z)*x)<
         (q.r-q.l)*Math.abs(z)/2+(q.f-q.b)*Math.abs(x)/2-1e-9)return false;
    }
    return true;
  }

  // Place corners just outside the wrapping. The chords of this ring pass
  // outside the circular icing even between two neighbouring waypoints.
  const corners=[];
  function corner(x,z){
    if(x>=left&&x<=right&&z>=back&&z<=front&&
       Math.hypot(x-cx,z-cz)>=radius&&!walls.some(q=>inside(x,z,q)))corners.push({x,z});
  }
  for(const q of walls)for(const x of [q.l-.04,q.r+.04]){
    corner(x,q.b-.04);
    corner(x,q.f+.04);
  }
  const sides=24,ring=(radius+.012)/Math.cos(Math.PI/sides);
  for(let i=0;cake&&i<sides;i++){
    const a=2*Math.PI*i/sides;
    corner(cx+ring*Math.sin(a),cz+ring*Math.cos(a));
  }
  function path(x,z,gx,gz){
    const start={x,z},goal=project(gx,gz,start);
    if(dist(start,goal)<1e-7)return [];
    if(clear(start,goal))return [goal];
    // Only corners visible from each waypoint can be joined directly.
    const nodes=[start,goal,...corners],cost=nodes.map(()=>Infinity),prev=[],done=[];
    cost[0]=0;
    for(;;){
      let best=-1;
      for(let i=0;i<nodes.length;i++){
        if(!done[i]&&cost[i]<(best<0?Infinity:cost[best]))best=i;
      }
      if(best<0)return [];
      if(best===1)break;
      done[best]=true;
      for(let i=1;i<nodes.length;i++)if(!done[i]){
        const distance=cost[best]+dist(nodes[best],nodes[i]);
        if(distance<cost[i]&&clear(nodes[best],nodes[i])){
          cost[i]=distance;
          prev[i]=best;
        }
      }
    }
    const route=[];
    for(let i=1;i;i=prev[i])route.unshift({...nodes[i]});
    return route;
  }
  function contains(x,z){
    const eps=1e-6;
    return x>=left-eps&&x<=right+eps&&z>=back-eps&&z<=front+eps&&
      Math.hypot(x-cx,z-cz)>=radius-eps&&
      !walls.some(q=>x>q.l+eps&&x<q.r-eps&&z>q.b+eps&&z<q.f-eps);
  }
  return {move,path,contains};
}

// The cellar of the pop-up card. The path, the arch and the travelling
// boy keep their world coordinates during the landing and the walk.
function makeDoorway(T,S,scene,earth){
  const {group,mesh,mat,ink,bead,block,put,shade}=S;
  const {PI,sin,cos}=Math;
  let seed=431,pigment=976;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const brush=()=>((pigment=pigment*16807%2147483647)/2147483647);
  const portal=group(scene,0,0,11.44);
  const opening=.835,spring=1.37;
  function path(r,p=new T.Shape()){
    p.moveTo(-r,0);p.lineTo(-r,spring);
    p.absarc(0,spring,r,PI,0,true);p.lineTo(r,0);p.closePath();return p;
  }
  // Broad translucent washes and broken dry-brush marks share a grain
  // direction. These are painted once, so they stick to each moving part.
  function wash(c,w,h,colors,direction){
    c.save();c.lineCap='round';
    for(let i=0;i<155;i++){
      const x=w*brush(),y=h*brush(),a=direction+.53*(brush()-.5);
      const size=(.024+.163*brush())*w;
      c.save();c.translate(x,y);c.rotate(a);c.scale(1,.28+.55*brush());
      const paint=colors[i%colors.length],g=c.createRadialGradient(0,0,0,0,0,size);
      g.addColorStop(0,paint+'51');g.addColorStop(.8,paint+'27');g.addColorStop(1,paint+'00');
      c.fillStyle=g;c.fillRect(-size,-size,2*size,2*size);
      c.globalAlpha=.1;c.strokeStyle=paint;
      for(let k=0;k<4;k++){
        const dy=(brush()-.5)*size*1.55;
        c.lineWidth=.7+brush()*size*.14;c.beginPath();
        c.moveTo(-size*brush(),dy);c.quadraticCurveTo(0,dy-3,size*brush(),dy+4);c.stroke();
      }
      c.restore();
    }
    c.restore();
  }
  function pencil(c,points,color,width,wobble=1.2){
    c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;
    c.beginPath();
    for(const [i,[x,y]] of points.entries()){
      c[i?'lineTo':'moveTo'](x+wobble*(brush()-.5),y+wobble*(brush()-.5));
    }
    c.stroke();
  }
  const wallShape=new T.Shape();
  wallShape.moveTo(-8,-1);wallShape.lineTo(8,-1);wallShape.lineTo(8,6.2);wallShape.lineTo(-8,6.2);wallShape.closePath();
  wallShape.holes.push(path(opening,new T.Path()));
  const rock=(color,map=earth)=>mat(color,{map,roughness:1,side:T.DoubleSide});
  const inscribed=new T.ShapeGeometry(wallShape,42),u=inscribed.attributes.uv;
  for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.16,u.getY(i)*.16);
  mesh(portal,inscribed,rock(0x9891ae));
  const floor=mesh(portal,new T.PlaneGeometry(16,11),rock(0x858199),0,-.048,5.5);
  floor.rotation.x=-PI/2;

  const chalk=ink(384,384,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,86,h);
    g.addColorStop(0,'#efdee3');g.addColorStop(.47,'#c0b7d6');g.addColorStop(1,'#9294bc');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    wash(c,w,h,['#8479ac','#9caccf','#f3d1c8','#fce8e5','#7586ac'],-.52);
    for(let j=0;j<40;j++){
      const x=brush()*w,y=brush()*h;
      pencil(c,[[x,y],[x+12,y-4],[x+19+14*brush(),y-12]],j%2?'#fff0cc62':'#51466639',.9+2*brush());
    }
  });
  const pathMats=[0xd5d8f4,0xa9abcd,0xfff0e7].map(v=>rock(v,chalk));
  const edge=rock(0x80718e,chalk);
  function dressStone(shape,m,x,y,z,depth,bevel,lift,turn,flat=false){
    const g=new T.ExtrudeGeometry(shape,{depth,bevelSize:bevel,bevelThickness:lift,bevelSegments:2,curveSegments:12});
    const pos=g.attributes.position,uv=g.attributes.uv;
    g.computeBoundingBox();
    const {min,max}=g.boundingBox;
    const flip=brush()<.5;
    for(let i=0;i<pos.count;i++){
      const u=(pos.getX(i)-min.x)/(max.x-min.x),v=(pos.getY(i)-min.y)/(max.y-min.y);
      uv.setXY(i,flip?1-u:u,v);
    }
    const slab=mesh(portal,g,[m,edge],x,y,z);
    if(flat)slab.rotation.set(-PI/2,0,turn,'YXZ');
    return slab;
  }
  // Keep the top of every slab at y=0 so both of the boy's contact
  // shadows can pass freely from the landing to the threshold.
  function paving(x,z,w,d,m,turn){
    const shape=new T.Shape(),a=w/2,b=d/2;
    const points=[[-a+.085,-b],[a-.12,-b],[a,-b+.1],[a,b-.075],[a-.09,b],[-a+.1,b],[-a,b-.12],[-a,-b+.072]];
    for(const [i,[x,y]] of points.entries())shape[i?'lineTo':'moveTo'](x+.04*(rand()-.5),y+.04*(rand()-.5));
    shape.closePath();
    dressStone(shape,m,x,-.099,z,.081,.019,.018,turn,true);
  }
  for(let row=0;row<10;row++){
    const z=.34+.66*row,wobble=.095*sin(row*1.77);
    if(row===5||row===4||row===0){
      paving(wobble,z,1.72,.616,pathMats[2],.017*sin(row));
    }else{
      const divider=.31*cos(2.35*row);
      paving(wobble-.49+divider*.5,z,.88+divider,.594,pathMats[0],.023*rand());
      paving(wobble+.49+divider*.5,z,.88-divider,.594,pathMats[2],-.01);
    }
  }
  for(let i=0;i<15;i++){
    const s=i%2?1:-1;
    paving(s*(1.19+rand()*.53),.67+Math.floor(i/2)*.82,.35+rand()*.33,.45+rand()*.16,pathMats[1],rand()-.5);
  }
  const pieces=new T.DodecahedronGeometry(1,1);
  const stones=put(portal,new T.InstancedMesh(pieces,pathMats[0],93)),obj=new T.Object3D();
  for(let i=0;i<stones.count;i++){
    const s=i%2?1:-1,r=i<13?.34+rand()*.47:.022+rand()**2*.29;
    const x=s*(i<13?1.54+rand()*2.73:1.04+rand()*3.22);
    const z=i<13?.25+rand()*.64:.57+rand()*6.8;
    obj.position.set(x,r*.12-.041,z);obj.rotation.set(rand(),rand()*6,.5*rand());
    obj.scale.set(r,r*(.62+rand()),r*.83);obj.updateMatrix();stones.setMatrixAt(i,obj.matrix);
    stones.setColorAt(i,new T.Color([0xc6b9dc,0xd4cae7,0xf7d5c0,0xaeadd3][i%4]));
    if(r>.235)shade(portal,x,-.041,z,3.8*r,3.3*r,.82).material.color.set(0x20172e);
  }

  // A narrow aubergine reveal sits behind the coloured stonework.
  const archColors=[0xe7d3dc,0xcac5e5,0xf9e1d1].map(v=>rock(v,chalk));
  const jamb=mat(0x573946,{roughness:1});
  const reveal=new T.Shape();
  reveal.moveTo(-1.04,0);reveal.lineTo(-1.04,spring);
  reveal.absarc(0,spring,1.04,PI,0,true);reveal.lineTo(1.04,0);
  reveal.lineTo(.777,0);reveal.lineTo(.777,spring);reveal.absarc(0,spring,.777,0,PI);
  reveal.lineTo(-.777,0);reveal.closePath();
  mesh(portal,new T.ExtrudeGeometry(reveal,{depth:.021,bevelEnabled:false,curveSegments:36}),jamb,0,0,.056);
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const stone=new T.Shape();
    const h=.202,w=.104;
    stone.moveTo(-w+.014,-h);stone.lineTo(w,-h+.005);stone.lineTo(w-.004,h-.004);
    stone.lineTo(-w+.006,h);stone.lineTo(-w,-h+.02);stone.closePath();
    dressStone(stone,archColors[(i+1+s)%3],s*.954,.228+i*.456,-.064,.25,.022,.022,0);
  }
  for(let i=0;i<11;i++){
    const s=new T.Shape(),a=i*PI/11+.009,b=(i+1)*PI/11-.009;
    const outer=i===5?1.158:1.073+rand()*.027;
    s.absarc(0,0,outer,a,b,false);s.absarc(0,0,.841,b,a,true);s.closePath();
    dressStone(s,archColors[i%3],0,spring,0,i===5?.263:.229,.008,.011,0);
  }
  block(portal,pathMats[2],0,-.044,.18,1.88,.118,.256,.019);

  // Paint the front as a single illustration. The face and its gilt lines
  // have the same UVs on both sides of the rotating, bevelled timber.
  const walnut=ink(600,812,(c,w,h)=>{
    const color=c.createLinearGradient(42,0,154,h);
    color.addColorStop(0,'#ad4757');color.addColorStop(.31,'#dc766f');
    color.addColorStop(.66,'#ca6065');color.addColorStop(1,'#9f414f');
    c.fillStyle=color;c.fillRect(0,0,w,h);
    for(let j=0;j<5;j++){
      const x=w*j/5;
      c.fillStyle=['#692b3a37','#ffca8825','#d6816525','#efab9133','#722e411f'][j];
      c.fillRect(x,0,w/5,h);
    }
    wash(c,w,h,['#ffcf91','#ffd4ad','#e8857b','#9b2d48','#89314e'],PI/2);
    for(let i=0;i<94;i++){
      const x=brush()*w,y=brush()*h,len=36+brush()*250;
      const pts=[];
      for(let j=0;j<=20;j++)pts.push([x+3.5*sin(j*.23+x*.34)+1.1*sin(j*.91),y+len*j/20]);
      pencil(c,pts,i%3?'#7d2c4029':'#ffd5af45',1.4+brush()*4,1.6);
    }
    for(let i=1;i<5;i++){
      const points=[];
      for(let j=0;j<64;j++)points.push([i*120+1.9*sin(i*7+j*.105)+.8*cos(j*.57),j*13]);
      pencil(c,points,'#6b284264',8);
      pencil(c,points,'#693145a3',3.7);
      pencil(c,points.map(([x,y])=>[x+5,y]),'#ffcb9caf',3.3);
    }
    // Two slightly uneven hand-ruled contours follow the arched leaf.
    function border(radius,bottom){
      const p=[];
      for(let i=0;i<20;i++)p.push([300-radius+1.5*sin(i*.6),bottom-(bottom-307)*i/20]);
      for(let j=0;j<=88;j++){
        const a=PI*j/88,r=radius+1.3*sin(5*a)+sin(14*a);
        p.push([300-r*cos(a),307-r*sin(a)]);
      }
      for(let i=1;i<=20;i++)p.push([300+radius+1.4*cos(i*.69),307+(bottom-307)*i/20]);
      for(let i=1;i<=32;i++)p.push([300+radius-2*radius*i/32,bottom+1.55*sin(i*.38)]);
      return p;
    }
    pencil(c,border(265,777),'#933e4b',14);
    pencil(c,border(265,777),'#ffdb9b',8,2);
    pencil(c,border(251,763),'#ffe9baeb',3.3,1.9);
    // Three rounded printed stars and the small dots between them echo
    // the star bunting on the open card. None of the paint emits light.
    function star(x,y,r,angle,col){
      const tips=[];
      for(let j=0;j<10;j++){
        const a=angle+j*PI/5,L=r*(j%2?.55:1)*(.93+.13*brush());
        tips.push([x+L*sin(a),y-L*cos(a)]);
      }
      c.beginPath();
      for(let j=0;j<=10;j++){
        const a=tips[j%10],b=tips[(j+1)%10];
        const X=(a[0]+b[0])*.5,Y=(a[1]+b[1])*.5;
        if(!j)c.moveTo(X,Y);else c.quadraticCurveTo(...a,X,Y);
      }
      c.lineJoin='round';c.strokeStyle='#993e50';c.lineWidth=14;c.stroke();
      c.strokeStyle='#ffebbf';c.lineWidth=7;c.stroke();
      c.fillStyle=col;c.fill();
    }
    for(const s of [-1,1]){
      star(300+s*121,228,41,s*.19,'#bcd3dc');
      for(const [x,y,r] of [[66,194,6],[87,202,4.5]]){
        c.fillStyle='#ffe4ad';c.beginPath();c.ellipse(300+s*x,y,r,r+.9,s*.32,0,PI*2);c.fill();
      }
      for(let i=0;i<3;i++){
        const x=300+s*(180+i*14),y=716-i*23;
        c.fillStyle='#ffdfa4db';c.beginPath();c.ellipse(x,y,5.5,14,-s*(.87-i*.33),0,PI*2);c.fill();
      }
    }
    star(300,177,59,-.06,'#ffcc77');
    const shade=c.createRadialGradient(284,333,185,300,351,482);
    shade.addColorStop(0,'#fb977600');shade.addColorStop(1,'#50132b68');
    c.fillStyle=shade;c.fillRect(0,0,w,h);
  });
  const wood=mat(0xffffff,{map:walnut,roughness:1});
  // A pin just inside the stile clears the masonry throughout its swing.
  // The front stop covers the closed seam. The foot clears the sill.
  const pin=.746,hinge=group(portal,-pin,0,-.006);
  const boards=new T.ExtrudeGeometry(path(.808),{depth:.069,bevelThickness:.004,bevelSize:.006,bevelSegments:2,curveSegments:32});
  const v=boards.attributes.position;
  for(let i=0;i<v.count;i++)boards.attributes.uv.setXY(i,.5+v.getX(i)/1.64,v.getY(i)/2.22);
  mesh(hinge,boards,[wood,jamb],pin,.012,-.0345);
  const bronze=mat(0x9b6047,{roughness:.95}),honey=mat(0xffcb80,{roughness:.92});
  const honeyBase=honey.color.clone();
  for(const y of [.39,1.425]){
    const plate=new T.Shape();
    plate.moveTo(0,-.049);plate.quadraticCurveTo(.16,-.032,.281,-.028);
    plate.quadraticCurveTo(.334,-.073,.404,0);
    plate.quadraticCurveTo(.337,.063,.281,.028);
    plate.quadraticCurveTo(.132,.034,0,.049);plate.closePath();
    mesh(hinge,new T.ExtrudeGeometry(plate,{depth:.014,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),bronze,.004,y,.041);
    for(const x of [.047,.334])bead(hinge,honey,x,y,.058,.019,.019,.007);
  }
  bead(hinge,bronze,pin+.524,.904,.048,.093,.145,.028);
  bead(hinge,honey,pin+.524,.938,.12,.084);
  bead(hinge,jamb,pin+.524,.82,.075,.013,.021,.009);
  return {portal,update(t,open){
    hinge.rotation.y=1.88*open;
    // Compensate for cool ambient light and the change to daylight.
    wood.color.setScalar(2.34-1.14*open);
    honey.color.copy(honeyBase).multiplyScalar(1.93-.8*open);
  }};
}

// The two sides of the door are painted onto the same sheet. Pigment
// follows each object, while the fine tooth of the stock stays on the page.
/* @include print */

/* @include cast */

/* @include house */

/* @include navigation */

function makeLandingRing(T,S,scene){
  const ring=S.group(scene);
  ring.visible=false;
  const map=S.ink(256,256,c=>{
    const {sin,cos,PI}=Math;
    let seed=742;
    const grain=()=>((seed=seed*16807%2147483647)/2147483647);
    c.translate(128,128);
    c.lineCap=c.lineJoin='round';
    function outline(radius,phase){
      c.beginPath();
      for(let i=0;i<240;i++){
        const a=i*PI/120;
        const r=radius+1.6*sin(3*a+phase)+sin(7*a-phase)+.5*cos(13*a)+grain()*1.6;
        c.lineTo(r*cos(a),r*sin(a));
      }
      c.closePath();
    }
    function stroke(width,color){
      c.lineWidth=width;c.strokeStyle=color;c.stroke();
    }
    outline(104,0);
    c.fillStyle='rgba(254,155,112,.49)';c.fill();
    stroke(37,'rgba(164,51,78,.94)');
    stroke(20,'#fff9de');
    outline(83,1.7);
    stroke(9,'rgba(195,63,82,.74)');
    stroke(4,'rgba(255,253,228,.94)');
    // A small buttercream star, drawn in the same uneven ink as the birthday hat.
    c.beginPath();
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5-.14,r=i%2?19:40+2*sin(i);
      c.lineTo(r*sin(a),-r*cos(a));
    }
    c.closePath();stroke(13,'rgba(182,60,79,.84)');c.fillStyle='#fff7d7';c.fill();

    // Tiny tangential skips leave the grain of the paper visible through both strokes.
    c.globalCompositeOperation='destination-out';
    for(let i=0;i<900;i++){
      const a=grain()*PI*2,r=81+grain()*36;
      c.beginPath();c.arc(0,0,r,a,a+.006+grain()*.057);
      c.globalAlpha=.14+grain()*.6;
      stroke(.5+grain()*1.5,'#000');
    }
  });
  const material=new T.MeshBasicMaterial({
    map,transparent:true,depthTest:false,depthWrite:false,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  });
  const mark=S.mesh(ring,new T.PlaneGeometry(.9,.9),material,0,.012,0);
  mark.rotation.x=-Math.PI/2;mark.renderOrder=8;
  mark.raycast=()=>{};
  return ring;
}

// All positions are sole positions in the same coordinate system as the walk map.
function makeJumpTerrain(boxes,cake,floorAt,navigation){
  const [blue,gold,pink]=boxes,{hypot,abs,max,min,sin,cos,atan2,PI,sqrt}=Math;
  const lower={...cake,id:'lower',tier:1,h:3.30,y:0};
  const upper={...cake,id:'upper',tier:2,h:6.35,y:0,r:2.65};
  const shelves=[gold,upper,pink,blue,lower];
  const tau=2*PI,clamp=(v,l,h)=>max(l,min(v,h));
  const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
  const height=(b,x,z)=>b?b.y+b.h+.046:floorAt(x,z);
  const spot=(b,x,z)=>({b,x,z,y:height(b,x,z)});
  const box=(b,x,z,pad=0)=>abs(x-b.x)<b.w/2+pad&&abs(z-b.z)<b.d/2+pad;
  const radius=(x,z)=>hypot(x-cake.x,z-cake.z);
  const rim=(b,a,r)=>spot(b,cake.x+r*sin(a),cake.z+r*cos(a));
  const inside=(b,x,z,pad=0)=>b.tier?radius(x,z)<b.r+pad:box(b,x,z,pad);
  const lights=[-1.47,-.49,.49,1.47].map(x=>({x,z:cake.z+(abs(x)<1?-.31:.07)}));
  const toppings=[];
  for(const b of [lower,upper]){
    for(let i=b===lower?0:1;i<(b===lower?20:10);i++){
      const a=b===lower?tau*i/20:PI+(i-5)*tau*.0875;
      toppings.push({...rim(b,a,b===lower?3.68:2.04),berry:i%2,tx:cos(a),tz:sin(a)});
    }
  }
  const nearCandle=(x,z,r)=>lights.some(c=>(x-c.x)**2+(z-c.z)**2<r*r);
  const bow=(x,z,pad)=>abs(x-pink.x)<1.66+pad&&abs(z-pink.z+.62)<.75+pad;
  function crowded(b,x,z,pad){
    if(b===upper&&abs(x)<1.25+pad&&abs(z-cake.z-2.1)<.14+pad)return true;
    for(const p of toppings){
      if(p.b!==b)continue;
      const dx=x-p.x,dz=z-p.z;
      if(abs(dx)>1||abs(dz)>1)continue;
      const s=b===upper?.93:1;
      if(((dx*p.tx-dz*p.tz)/(s*.55+pad))**2+((dz*p.tx+dx*p.tz)/(s*(p.berry?.35:.545)+pad))**2<1)return true;
    }
    return false;
  }
  function valid(b,x,z){
    if(!b||b===blue||b===gold)return navigation(b).contains(x,z);
    if(!inside(b,x,z,b.tier?-.095:-.18))return false;
    if(b===pink)return !bow(x,z,.16);
    if(b===lower&&radius(x,z)<3.045)return false;
    if(b===upper&&nearCandle(x,z,.622))return false;
    return !crowded(b,x,z,.225);
  }
  function surface(x,z,y){
    for(const b of shelves)if(height(b,x,z)<=y+.025&&inside(b,x,z))return height(b,x,z);
    return floorAt(x,z);
  }
  // Keep the line of flight out of walls, ribbons, frosting and candle stems.
  function blocked(x,y,z){
    for(const b of shelves)if(y<height(b,x,z)-.036&&inside(b,x,z,b.tier?.28:.085))return true;
    if(y<blue.h-.38&&z>blue.z&&z<blue.z+blue.d/2+.795&&abs(x-blue.x)<1.51)return true;
    if(y<5.15&&bow(x,z,-.04))return true;
    if(abs(x-gold.x)<3.1&&abs(z-gold.z+.64)<1.25&&y>gold.y+gold.h-.25){
      for(const side of [-1,1]){
        const dy=gold.y+gold.h+.01+(side<0?2.23:1.56)+1.34-y;
        if(((x-gold.x+.04-side*1.43)/1.36)**2+((z-gold.z+.64)/1.21)**2+
            ((dy-clamp(dy,0,1.32))/1.5)**2<1)return true;
      }
    }
    if(radius(x,z)<5){
      if(y<7.7&&abs(x)<1.32&&abs(z-cake.z-2.10)<.23)return true;
      if(y<4.61&&crowded(lower,x,z,-.015))return true;
      if(y<7.58&&crowded(upper,x,z,-.015))return true;
      if(y<9.95&&nearCandle(x,z,.5))return true;
    }
    return false;
  }
  // Constant vertical acceleration, with a little extra time over the lip of a tall step.
  function sample(j,u,out){
    const {a,b,up,down,top,bias}=j;
    const v=bias>0?u**(1+bias):bias<0?1-(1-u)**(1-bias):u;
    out.x=a.x+(b.x-a.x)*v;out.z=a.z+(b.z-a.z)*v;
    out.y=top-(up-(up+down)*u)**2;
    return out;
  }
  function plan(from,b,x,z){
    const a={x:from.x,y:from.y,z:from.z},to=spot(b,x,z),d=dist(a,to),dy=to.y-a.y;
    if(d>6.05||dy>4.19||dy< -4.2||!valid(b,x,z))return null;
    const j={a,b:to,d,dy,duration:.515+.038*d+.032*abs(dy)};
    const p={};
    for(const extra of [0,.54,1.07]){
      const top=max(to.y,a.y)+.755+min(1,d*.19)+extra;
      Object.assign(j,{top,up:sqrt(top-a.y),down:sqrt(top-to.y)});
      // Aim for a natural parabola first. Delay passing a high ledge only if needed.
      for(const offset of [0,1.15,2.55]){
        j.bias=clamp(dy/3,-1,1)*(.55+offset);
        let ok=true;
        const n=max(36,Math.ceil((1+abs(j.bias))*d/.128));
        for(let i=1;i<n;i++){
          sample(j,i/n,p);
          if(blocked(p.x,p.y,p.z)){ok=false;break}
        }
        if(ok)return j;
        if(abs(dy)<.1)break;
      }
    }
    return null;
  }
  // Project onto a lid or icing rim. Search only the small patch around the cursor.
  function snap(from,b,x,z,maxGap=.84){
    if(abs(height(b,x,z)-from.y)>4.2||hypot(x-from.x,z-from.z)>6.05+maxGap)return null;
    const ix=x,iz=z;
    if(b?.tier){
      const a=atan2(x-cake.x,z-cake.z),r=radius(x,z);
      if(r>b.r+maxGap||b===lower&&r<3.04-maxGap)return null;
      const nearest=rim(b,a,clamp(r,b===lower?3.07:0,b.r-.18));
      x=nearest.x;z=nearest.z;
    }else if(b){
      x=clamp(x,b.x-b.w/2+.24,b.x+b.w/2-.24);
      z=clamp(z,b.z-b.d/2+.24,b.z+b.d/2-.24);
    }
    if(hypot(ix-x,iz-z)>maxGap)return null;
    const direct=plan(from,b,x,z);
    if(direct)return direct;
    for(let i=1;i<=Math.ceil(maxGap/.135);i++){
      const r=min(i*.135,maxGap),n=i*5+5;
      for(let k=0;k<n;k++){
        const px=x+r*sin(tau*k/n),pz=z+r*cos(tau*k/n);
        if(hypot(ix-px,iz-pz)>maxGap)continue;
        if(!valid(b,px,pz))continue;
        const j=plan(from,b,px,pz);
        if(j)return j;
      }
    }
    return null;
  }
  // A moving tap stays on the same surface, even at the edge of a box.
  function hop(from,b,dx,dz){
    const l=hypot(dx,dz);
    if(l>.075)for(let d=b?1.48:2.3;d>.13;d-=.12){
      const p=plan(from,b,from.x+d*dx/l,from.z+d*dz/l);
      if(p)return p;
    }
    return {a:{x:from.x,y:from.y,z:from.z},b:spot(b,from.x,from.z),d:0,dy:0,
      duration:.515,top:from.y+.755,up:sqrt(.755),down:sqrt(.755),bias:0};
  }
  function suggest(from,b,angle,descend=false){
    if(descend&&!b)return null;
    const a=atan2(from.x-cake.x,from.z-cake.z);
    const front=(box)=>spot(box,box.x,box.z+box.d/2-.52);
    const candidates=[];
    function edges(box){
      for(const sign of [1,-1]){
        const x=box.x+sign*(box.w/2-.46),z=box.z+sign*(box.d/2-(box===gold&&sign<0?.31:.47));
        const w=box.w/2-.47,d=box.d/2-.47;
        const nearX=clamp(from.x,box.x-w,box.x+w),nearZ=clamp(from.z,box.z-d,box.z+d);
        for(const xi of [nearX,box.x,box.x-w*.76,box.x+w*.76])candidates.push(spot(box,xi,z));
        for(const zi of [nearZ,box.z,box.z-d,box.z+d])candidates.push(spot(box,x,zi));
      }
    }
    if(descend){
      if(b===upper)for(let i=0;i<20;i++)candidates.push(rim(lower,tau*(i+.5)/20,4.38));
      else if(b===gold)edges(blue);
      else for(let i=0;i<32;i++){
        const angle=tau*i/32;
        candidates.push(b===lower?rim(null,angle,5.94):spot(null,b.x+3.58*sin(angle),b.z+3.58*cos(angle)));
      }
    }else if(b===pink||b===gold){
      for(let i=0;i<20;i++)candidates.push(rim(lower,tau*(i+.5)/20,4.36));
    }else if(b===blue)edges(gold);
    else if(b===lower){
      for(const x of [0,.36,-.36,.86,-.86])for(const z of [.78,-1.06])candidates.push(spot(upper,x,cake.z+z));
    }else if(b===upper)return suggest(from,b,angle,true);
    else {
      if(dist(from,blue)<6.5)edges(blue);
      if(dist(from,pink)<6.5)candidates.push(front(pink));
      if(radius(from.x,from.z)<7.2){
        for(const da of [0,.11,-.11])candidates.push(rim(lower,a+da,4.49));
      }
    }
    // Prefer the open icing in front of the candles to an equally reachable
    // spot directly behind a strawberry, where the depth is hard to judge.
    const score=p=>dist(from,p)+(p.b===upper?1.2*max(0,abs(p.x)-.36):0);
    candidates.sort((p,q)=>score(p)-score(q));
    for(const p of candidates){
      const j=plan(from,p.b,p.x,p.z);
      if(j)return j;
    }
    if(descend)return null;
    return hop(from,b,sin(angle),cos(angle));
  }
  function move(b,from,dx,dz){
    const d=hypot(dx,dz),a=atan2(dx,dz);
    for(const offset of [0,.21,-.21,.47,-.47,.78,-.78,1.14,-1.14,1.4,-1.4]){
      const k=d*cos(offset),x=from.x+k*sin(a+offset),z=from.z+k*cos(a+offset);
      if(valid(b,x,z))return {x,z};
    }
    return from;
  }
  // Lids can now be reached on both sides of the bow. Use the nearest clear
  // side when walking back to the original handholds or a tap on the lid.
  function lidPath(b,from,to){
    function clear(p,q){
      const n=Math.ceil(dist(p,q)/.03);
      for(let i=1;i<=n;i++){
        if(!valid(b,p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n))return false;
      }
      return true;
    }
    if(clear(from,to))return [to];
    if(b!==pink)return navigation(b).path(from.x,from.z,to.x,to.z);
    const corners=[-1,1].flatMap(s=>[-1,1].map(k=>({x:b.x+s*1.94,z:b.z-.62+k*1.012})));
    const points=[from,...corners,to],d=points.map(()=>Infinity),via=[],seen=new Set();
    d[0]=0;
    for(;;){
      let k=-1;
      for(let i=0;i<points.length;i++)if(!seen.has(i)&&d[i]<(d[k]??Infinity))k=i;
      if(k<0)return [];
      if(k===points.length-1){
        const path=[];
        for(;k;k=via[k])path.unshift(points[k]);
        return path;
      }
      seen.add(k);
      for(let i=1;i<points.length;i++){
        const cost=d[k]+dist(points[k],points[i]);
        if(cost<d[i]&&clear(points[k],points[i])){d[i]=cost;via[i]=k}
      }
    }
  }
  return {lower,upper,shelves,toppings,lights,valid,inside,height,surface,plan,snap,hop,suggest,sample,move,lidPath};
}

/* @include inside-card */

makeTreasure();
})();

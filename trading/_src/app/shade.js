// Soft shadows without grain. three turns its few samples by a random angle at every pixel, which shows as speckle on flat paper;
// nine fixed, weighted samples (the tent filter from "The Witness") give the same softness as an even edge.
import { ShaderChunk } from "three";

const key = "shadowmap_pars_fragment", src = ShaderChunk[key];
const from = src.indexOf("vec2 radius = shadowRadius * texelSize;"), to = src.indexOf(") * 0.2;", from);
if (from > 0 && to > from) ShaderChunk[key] = src.slice(0, from) + `
				vec2 uv = shadowCoord.xy * shadowMapSize, base = floor( uv + 0.5 ), f = uv + 0.5 - base;
				base = ( base - 0.5 ) * texelSize;
				vec3 wx = vec3( 4.0 - 3.0 * f.x, 7.0, 1.0 + 3.0 * f.x ), wy = vec3( 4.0 - 3.0 * f.y, 7.0, 1.0 + 3.0 * f.y );
				vec3 px = vec3( ( 3.0 - 2.0 * f.x ) / wx.x - 2.0, ( 3.0 + f.x ) / 7.0, f.x / wx.z + 2.0 ) * texelSize.x + base.x;
				vec3 py = vec3( ( 3.0 - 2.0 * f.y ) / wy.x - 2.0, ( 3.0 + f.y ) / 7.0, f.y / wy.z + 2.0 ) * texelSize.y + base.y;
				#define SHADE( i, j ) wx[ i ] * wy[ j ] * texture( shadowMap, vec3( px[ i ], py[ j ], shadowCoord.z ) )
				shadow = ( SHADE( 0, 0 ) + SHADE( 1, 0 ) + SHADE( 2, 0 ) + SHADE( 0, 1 ) + SHADE( 1, 1 ) + SHADE( 2, 1 ) + SHADE( 0, 2 ) + SHADE( 1, 2 ) + SHADE( 2, 2 ) ) / 144.0;
				#undef SHADE
` + src.slice(to + ") * 0.2;".length);

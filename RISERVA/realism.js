(()=>{var e=window.__app.T,ft=e.ACESFilmicToneMapping,de=e.AddEquation,ho=e.AddOperation,mo=e.AdditiveAnimationBlendMode,xo=e.AdditiveBlending,ht=e.AgXToneMapping,go=e.AlphaFormat,vo=e.AlwaysCompare,So=e.AlwaysDepth,Mo=e.AlwaysStencilFunc,To=e.AmbientLight,Co=e.AnimationAction,Ao=e.AnimationClip,yo=e.AnimationLoader,_o=e.AnimationMixer,Eo=e.AnimationObjectGroup,Ro=e.AnimationUtils,Po=e.ArcCurve,bo=e.ArrayCamera,wo=e.ArrowHelper,Do=e.AttachedBindMode,Bo=e.Audio,Go=e.AudioAnalyser,Fo=e.AudioContext,Lo=e.AudioListener,No=e.AudioLoader,Io=e.AxesHelper,dt=e.BackSide,Uo=e.BasicDepthPacking,zo=e.BasicShadowMap,Oo=e.BatchedMesh,Vo=e.Bone,ko=e.BooleanKeyframeTrack,Ho=e.Box2,Wo=e.Box3,qo=e.Box3Helper,jo=e.BoxGeometry,Xo=e.BoxHelper,Ee=e.BufferAttribute,Re=e.BufferGeometry,Zo=e.BufferGeometryLoader,Yo=e.ByteType,Qo=e.Cache,Ko=e.Camera,$o=e.CameraHelper,Jo=e.CanvasTexture,er=e.CapsuleGeometry,tr=e.CatmullRomCurve3,mt=e.CineonToneMapping,xt=e.CircleGeometry,or=e.ClampToEdgeWrapping,gt=e.Clock,k=e.Color,rr=e.ColorKeyframeTrack,vt=e.ColorManagement,nr=e.CompressedArrayTexture,ir=e.CompressedCubeTexture,ar=e.CompressedTexture,sr=e.CompressedTextureLoader,ot=e.ConeGeometry,cr=e.ConstantAlphaFactor,lr=e.ConstantColorFactor,pr=e.Controls,ur=e.CubeCamera,fr=e.CubeReflectionMapping,hr=e.CubeRefractionMapping,dr=e.CubeTexture,mr=e.CubeTextureLoader,xr=e.CubeUVReflectionMapping,gr=e.CubicBezierCurve,vr=e.CubicBezierCurve3,Sr=e.CubicInterpolant,Mr=e.CullFaceBack,Tr=e.CullFaceFront,Cr=e.CullFaceFrontBack,Ar=e.CullFaceNone,yr=e.Curve,_r=e.CurvePath,St=e.CustomBlending,Er=e.CustomToneMapping,Mt=e.CylinderGeometry,Rr=e.Cylindrical,Pr=e.Data3DTexture,br=e.DataArrayTexture,Pe=e.DataTexture,wr=e.DataTextureLoader,Dr=e.DataUtils,Br=e.DecrementStencilOp,Gr=e.DecrementWrapStencilOp,Fr=e.DefaultLoadingManager,Lr=e.DepthFormat,Tt=e.DepthStencilFormat,Ct=e.DepthTexture,Nr=e.DetachedBindMode,Ir=e.DirectionalLight,Ur=e.DirectionalLightHelper,zr=e.DiscreteInterpolant,Or=e.DodecahedronGeometry,Vr=e.DoubleSide,rt=e.DstAlphaFactor,nt=e.DstColorFactor,kr=e.DynamicCopyUsage,Hr=e.DynamicDrawUsage,Wr=e.DynamicReadUsage,qr=e.EdgesGeometry,jr=e.EllipseCurve,Xr=e.EqualCompare,Zr=e.EqualDepth,Yr=e.EqualStencilFunc,Qr=e.EquirectangularReflectionMapping,Kr=e.EquirectangularRefractionMapping,$r=e.Euler,Jr=e.EventDispatcher,en=e.ExtrudeGeometry,tn=e.FileLoader,on=e.Float16BufferAttribute,be=e.Float32BufferAttribute,rn=e.FloatType,nn=e.Fog,an=e.FogExp2,sn=e.FramebufferTexture,cn=e.FrontSide,ln=e.Frustum,pn=e.GLBufferAttribute,un=e.GLSL1,fn=e.GLSL3,hn=e.GreaterCompare,dn=e.GreaterDepth,mn=e.GreaterEqualCompare,xn=e.GreaterEqualDepth,gn=e.GreaterEqualStencilFunc,vn=e.GreaterStencilFunc,Sn=e.GridHelper,Mn=e.Group,X=e.HalfFloatType,Tn=e.HemisphereLight,Cn=e.HemisphereLightHelper,we=e.IcosahedronGeometry,An=e.ImageBitmapLoader,yn=e.ImageLoader,_n=e.ImageUtils,En=e.IncrementStencilOp,Rn=e.IncrementWrapStencilOp,Zt=e.InstancedBufferAttribute,Pn=e.InstancedBufferGeometry,bn=e.InstancedInterleavedBuffer,wn=e.InstancedMesh,Dn=e.Int16BufferAttribute,Bn=e.Int32BufferAttribute,Gn=e.Int8BufferAttribute,Fn=e.IntType,Yt=e.InterleavedBuffer,Qt=e.InterleavedBufferAttribute,Ln=e.Interpolant,Nn=e.InterpolateDiscrete,In=e.InterpolateLinear,Un=e.InterpolateSmooth,zn=e.InvertStencilOp,On=e.KeepStencilOp,Vn=e.KeyframeTrack,kn=e.LOD,Hn=e.LatheGeometry,Wn=e.Layers,qn=e.LessCompare,jn=e.LessDepth,Xn=e.LessEqualCompare,Zn=e.LessEqualDepth,Yn=e.LessEqualStencilFunc,Qn=e.LessStencilFunc,Kn=e.Light,$n=e.LightProbe,Jn=e.Line,ei=e.Line3,ti=e.LineBasicMaterial,oi=e.LineCurve,ri=e.LineCurve3,ni=e.LineDashedMaterial,ii=e.LineLoop,ai=e.LineSegments,si=e.LinearFilter,ci=e.LinearInterpolant,li=e.LinearMipMapLinearFilter,pi=e.LinearMipMapNearestFilter,ui=e.LinearMipmapLinearFilter,fi=e.LinearMipmapNearestFilter,hi=e.LinearSRGBColorSpace,At=e.LinearToneMapping,di=e.LinearTransfer,mi=e.Loader,xi=e.LoaderUtils,gi=e.LoadingManager,vi=e.LoopOnce,Si=e.LoopPingPong,Mi=e.LoopRepeat,Ti=e.LuminanceAlphaFormat,Ci=e.LuminanceFormat,Ai=e.MOUSE,yi=e.Material,_i=e.MaterialLoader,yt=e.MathUtils,Ei=e.Matrix2,Ri=e.Matrix3,Y=e.Matrix4,Pi=e.MaxEquation,Q=e.Mesh,_t=e.MeshBasicMaterial,bi=e.MeshDepthMaterial,wi=e.MeshDistanceMaterial,Di=e.MeshLambertMaterial,Bi=e.MeshMatcapMaterial,Et=e.MeshNormalMaterial,Gi=e.MeshPhongMaterial,Fi=e.MeshPhysicalMaterial,Li=e.MeshStandardMaterial,Ni=e.MeshToonMaterial,Ii=e.MinEquation,Ui=e.MirroredRepeatWrapping,zi=e.MixOperation,Oi=e.MultiplyBlending,Vi=e.MultiplyOperation,it=e.NearestFilter,ki=e.NearestMipMapLinearFilter,Hi=e.NearestMipMapNearestFilter,Wi=e.NearestMipmapLinearFilter,qi=e.NearestMipmapNearestFilter,De=e.NeutralToneMapping,ji=e.NeverCompare,Xi=e.NeverDepth,Zi=e.NeverStencilFunc,G=e.NoBlending,Yi=e.NoColorSpace,Qi=e.NoToneMapping,Ki=e.NormalAnimationBlendMode,$i=e.NormalBlending,Ji=e.NotEqualCompare,ea=e.NotEqualDepth,ta=e.NotEqualStencilFunc,oa=e.NumberKeyframeTrack,ra=e.Object3D,na=e.ObjectLoader,ia=e.ObjectSpaceNormalMap,aa=e.OctahedronGeometry,sa=e.OneFactor,ca=e.OneMinusConstantAlphaFactor,la=e.OneMinusConstantColorFactor,pa=e.OneMinusDstAlphaFactor,ua=e.OneMinusDstColorFactor,fa=e.OneMinusSrcAlphaFactor,ha=e.OneMinusSrcColorFactor,Rt=e.OrthographicCamera,da=e.PCFShadowMap,ma=e.PCFSoftShadowMap,Pt=e.PMREMGenerator,xa=e.Path,ga=e.PerspectiveCamera,va=e.Plane,Sa=e.PlaneGeometry,Ma=e.PlaneHelper,Ta=e.PointLight,Ca=e.PointLightHelper,Aa=e.Points,ya=e.PointsMaterial,_a=e.PolarGridHelper,Ea=e.PolyhedronGeometry,Ra=e.PositionalAudio,Pa=e.PropertyBinding,ba=e.PropertyMixer,wa=e.QuadraticBezierCurve,Da=e.QuadraticBezierCurve3,Ba=e.Quaternion,Ga=e.QuaternionKeyframeTrack,Fa=e.QuaternionLinearInterpolant,La=e.RED_GREEN_RGTC2_Format,Na=e.RED_RGTC1_Format,Ia=e.REVISION,Ua=e.RGBADepthPacking,bt=e.RGBAFormat,za=e.RGBAIntegerFormat,Oa=e.RGBA_ASTC_10x10_Format,Va=e.RGBA_ASTC_10x5_Format,ka=e.RGBA_ASTC_10x6_Format,Ha=e.RGBA_ASTC_10x8_Format,Wa=e.RGBA_ASTC_12x10_Format,qa=e.RGBA_ASTC_12x12_Format,ja=e.RGBA_ASTC_4x4_Format,Xa=e.RGBA_ASTC_5x4_Format,Za=e.RGBA_ASTC_5x5_Format,Ya=e.RGBA_ASTC_6x5_Format,Qa=e.RGBA_ASTC_6x6_Format,Ka=e.RGBA_ASTC_8x5_Format,$a=e.RGBA_ASTC_8x6_Format,Ja=e.RGBA_ASTC_8x8_Format,es=e.RGBA_BPTC_Format,ts=e.RGBA_ETC2_EAC_Format,os=e.RGBA_PVRTC_2BPPV1_Format,rs=e.RGBA_PVRTC_4BPPV1_Format,ns=e.RGBA_S3TC_DXT1_Format,is=e.RGBA_S3TC_DXT3_Format,as=e.RGBA_S3TC_DXT5_Format,ss=e.RGBDepthPacking,cs=e.RGBFormat,ls=e.RGBIntegerFormat,ps=e.RGB_BPTC_SIGNED_Format,us=e.RGB_BPTC_UNSIGNED_Format,fs=e.RGB_ETC1_Format,hs=e.RGB_ETC2_Format,ds=e.RGB_PVRTC_2BPPV1_Format,ms=e.RGB_PVRTC_4BPPV1_Format,xs=e.RGB_S3TC_DXT1_Format,gs=e.RGDepthPacking,vs=e.RGFormat,Ss=e.RGIntegerFormat,wt=e.RawShaderMaterial,Ms=e.Ray,Ts=e.Raycaster,Cs=e.RectAreaLight,As=e.RedFormat,ys=e.RedIntegerFormat,Dt=e.ReinhardToneMapping,_s=e.RenderTarget,K=e.RepeatWrapping,Es=e.ReplaceStencilOp,Rs=e.ReverseSubtractEquation,Ps=e.RingGeometry,bs=e.SIGNED_RED_GREEN_RGTC2_Format,ws=e.SIGNED_RED_RGTC1_Format,Ds=e.SRGBColorSpace,Bt=e.SRGBTransfer,Gt=e.Scene,Bs=e.ShaderChunk,Gs=e.ShaderLib,F=e.ShaderMaterial,Fs=e.ShadowMaterial,Ls=e.Shape,Ns=e.ShapeGeometry,Is=e.ShapePath,Us=e.ShapeUtils,zs=e.ShortType,Os=e.Skeleton,Vs=e.SkeletonHelper,ks=e.SkinnedMesh,Hs=e.Source,Ws=e.Sphere,at=e.SphereGeometry,qs=e.Spherical,js=e.SphericalHarmonics3,Xs=e.SplineCurve,Zs=e.SpotLight,Ys=e.SpotLightHelper,Qs=e.Sprite,Ks=e.SpriteMaterial,$s=e.SrcAlphaFactor,Js=e.SrcAlphaSaturateFactor,ec=e.SrcColorFactor,tc=e.StaticCopyUsage,oc=e.StaticDrawUsage,rc=e.StaticReadUsage,nc=e.StereoCamera,ic=e.StreamCopyUsage,ac=e.StreamDrawUsage,sc=e.StreamReadUsage,cc=e.StringKeyframeTrack,lc=e.SubtractEquation,pc=e.SubtractiveBlending,uc=e.TOUCH,fc=e.TangentSpaceNormalMap,hc=e.TetrahedronGeometry,dc=e.Texture,mc=e.TextureLoader,xc=e.TextureUtils,gc=e.TorusGeometry,vc=e.TorusKnotGeometry,Sc=e.Triangle,Kt=e.TriangleFanDrawMode,$t=e.TriangleStripDrawMode,Jt=e.TrianglesDrawMode,Mc=e.TubeGeometry,Tc=e.UVMapping,Cc=e.Uint16BufferAttribute,Ac=e.Uint32BufferAttribute,yc=e.Uint8BufferAttribute,_c=e.Uint8ClampedBufferAttribute,Ec=e.Uniform,Rc=e.UniformsGroup,Pc=e.UniformsLib,N=e.UniformsUtils,Ft=e.UnsignedByteType,Lt=e.UnsignedInt248Type,bc=e.UnsignedInt5999Type,wc=e.UnsignedIntType,Dc=e.UnsignedShort4444Type,Bc=e.UnsignedShort5551Type,Gc=e.UnsignedShortType,Fc=e.VSMShadowMap,I=e.Vector2,L=e.Vector3,Lc=e.Vector4,Nc=e.VectorKeyframeTrack,Ic=e.VideoTexture,Uc=e.WebGL3DRenderTarget,zc=e.WebGLArrayRenderTarget,Oc=e.WebGLCoordinateSystem,Vc=e.WebGLCubeRenderTarget,kc=e.WebGLMultipleRenderTargets,Z=e.WebGLRenderTarget,Hc=e.WebGLRenderer,Wc=e.WebGLUtils,qc=e.WebGPUCoordinateSystem,jc=e.WireframeGeometry,Xc=e.WrapAroundEnding,Zc=e.ZeroCurvatureEnding,me=e.ZeroFactor,Yc=e.ZeroSlopeEnding,Qc=e.ZeroStencilOp,Kc=e.createCanvasElement;var $={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var D=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},to=new Rt(-1,1,1,-1,0,1),st=class extends Re{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}},oo=new st,H=class{constructor(t){this._mesh=new Q(oo,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,to)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Be=class extends D{constructor(t,o){super(),this.textureID=o!==void 0?o:"tDiffuse",t instanceof F?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=N.clone(t.uniforms),this.material=new F({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new H(this.material)}render(t,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xe=class extends D{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,n){let r=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,c;this.inverse?(a=0,c=1):(a=1,c=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(c),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Ge=class extends D{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fe=class{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){let n=t.getSize(new I);this._width=n.width,this._height=n.height,o=new Z(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:X}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Be($),this.copyPass.material.blending=G,this.clock=new gt}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let o=this.renderer.getRenderTarget(),n=!1;for(let r=0,i=this.passes.length;r<i;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let c=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),h.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}xe!==void 0&&(a instanceof xe?n=!0:a instanceof Ge&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){let o=this.renderer.getSize(new I);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Le=class extends D{constructor(t,o,n=null,r=null,i=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new k}render(t,o,n){let r=t.autoClear;t.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=r}};var ge={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new I},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Y},cameraProjectionMatrixInverse:{value:new Y},cameraWorldMatrix:{value:new Y},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ve={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ne={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Nt(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),o=ro(t),n=o.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){let c=o[a],h=2*Math.PI*c/n,p=new L(Math.cos(h),Math.sin(h),0).normalize();r[a*4]=(p.x*.5+.5)*255,r[a*4+1]=(p.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}let i=new Pe(r,t,t);return i.wrapS=K,i.wrapT=K,i.needsUpdate=!0,i}function ro(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),o=t*t,n=Array(o).fill(0),r=Math.floor(t/2),i=t-1;for(let a=1;a<=o;){if(r===-1&&i===t?(i=t-2,r=0):(i===t&&(i=0),r<0&&(r=t-1)),n[r*t+i]!==0){i-=2,r++;continue}else n[r*t+i]=a++;i++,r--}return n}var Se={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ct(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new I},cameraProjectionMatrixInverse:{value:new Y},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ct(s,t,o){let n=no(s,t,o),r="vec3[SAMPLES](";for(let i=0;i<s;i++){let a=n[i];r+=`vec3(${a.x}, ${a.y}, ${a.z})${i<s-1?",":")"}`}return r}function no(s,t,o){let n=[];for(let r=0;r<s;r++){let i=2*Math.PI*t*r/s,a=Math.pow(r/(s-1),o);n.push(new L(Math.cos(i),Math.sin(i),a))}return n}var Ie=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(t.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,o,n){return t[0]*o+t[1]*n}dot3(t,o,n,r){return t[0]*o+t[1]*n+t[2]*r}dot4(t,o,n,r,i){return t[0]*o+t[1]*n+t[2]*r+t[3]*i}noise(t,o){let n,r,i,a=.5*(Math.sqrt(3)-1),c=(t+o)*a,h=Math.floor(t+c),p=Math.floor(o+c),l=(3-Math.sqrt(3))/6,f=(h+p)*l,d=h-f,u=p-f,x=t-d,C=o-u,y,_;x>C?(y=1,_=0):(y=0,_=1);let m=x-y+l,S=C-_+l,T=x-1+2*l,P=C-1+2*l,g=h&255,v=p&255,b=this.perm[g+this.perm[v]]%12,M=this.perm[g+y+this.perm[v+_]]%12,A=this.perm[g+1+this.perm[v+1]]%12,E=.5-x*x-C*C;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[b],x,C));let R=.5-m*m-S*S;R<0?r=0:(R*=R,r=R*R*this.dot(this.grad3[M],m,S));let B=.5-T*T-P*P;return B<0?i=0:(B*=B,i=B*B*this.dot(this.grad3[A],T,P)),70*(n+r+i)}noise3d(t,o,n){let r,i,a,c,p=(t+o+n)*.3333333333333333,l=Math.floor(t+p),f=Math.floor(o+p),d=Math.floor(n+p),u=1/6,x=(l+f+d)*u,C=l-x,y=f-x,_=d-x,m=t-C,S=o-y,T=n-_,P,g,v,b,M,A;m>=S?S>=T?(P=1,g=0,v=0,b=1,M=1,A=0):m>=T?(P=1,g=0,v=0,b=1,M=0,A=1):(P=0,g=0,v=1,b=1,M=0,A=1):S<T?(P=0,g=0,v=1,b=0,M=1,A=1):m<T?(P=0,g=1,v=0,b=0,M=1,A=1):(P=0,g=1,v=0,b=1,M=1,A=0);let E=m-P+u,R=S-g+u,B=T-v+u,ee=m-b+2*u,te=S-M+2*u,oe=T-A+2*u,re=m-1+3*u,ne=S-1+3*u,w=T-1+3*u,W=l&255,q=f&255,j=d&255,Ce=this.perm[W+this.perm[q+this.perm[j]]]%12,Ae=this.perm[W+P+this.perm[q+g+this.perm[j+v]]]%12,ye=this.perm[W+b+this.perm[q+M+this.perm[j+A]]]%12,_e=this.perm[W+1+this.perm[q+1+this.perm[j+1]]]%12,U=.6-m*m-S*S-T*T;U<0?r=0:(U*=U,r=U*U*this.dot3(this.grad3[Ce],m,S,T));let z=.6-E*E-R*R-B*B;z<0?i=0:(z*=z,i=z*z*this.dot3(this.grad3[Ae],E,R,B));let O=.6-ee*ee-te*te-oe*oe;O<0?a=0:(O*=O,a=O*O*this.dot3(this.grad3[ye],ee,te,oe));let V=.6-re*re-ne*ne-w*w;return V<0?c=0:(V*=V,c=V*V*this.dot3(this.grad3[_e],re,ne,w)),32*(r+i+a+c)}noise4d(t,o,n,r){let i=this.grad4,a=this.simplex,c=this.perm,h=(Math.sqrt(5)-1)/4,p=(5-Math.sqrt(5))/20,l,f,d,u,x,C=(t+o+n+r)*h,y=Math.floor(t+C),_=Math.floor(o+C),m=Math.floor(n+C),S=Math.floor(r+C),T=(y+_+m+S)*p,P=y-T,g=_-T,v=m-T,b=S-T,M=t-P,A=o-g,E=n-v,R=r-b,B=M>A?32:0,ee=M>E?16:0,te=A>E?8:0,oe=M>R?4:0,re=A>R?2:0,ne=E>R?1:0,w=B+ee+te+oe+re+ne,W=a[w][0]>=3?1:0,q=a[w][1]>=3?1:0,j=a[w][2]>=3?1:0,Ce=a[w][3]>=3?1:0,Ae=a[w][0]>=2?1:0,ye=a[w][1]>=2?1:0,_e=a[w][2]>=2?1:0,U=a[w][3]>=2?1:0,z=a[w][0]>=1?1:0,O=a[w][1]>=1?1:0,V=a[w][2]>=1?1:0,ut=a[w][3]>=1?1:0,Oe=M-W+p,Ve=A-q+p,ke=E-j+p,He=R-Ce+p,We=M-Ae+2*p,qe=A-ye+2*p,je=E-_e+2*p,Xe=R-U+2*p,Ze=M-z+3*p,Ye=A-O+3*p,Qe=E-V+3*p,Ke=R-ut+3*p,$e=M-1+4*p,Je=A-1+4*p,et=E-1+4*p,tt=R-1+4*p,ie=y&255,ae=_&255,se=m&255,ce=S&255,Ht=c[ie+c[ae+c[se+c[ce]]]]%32,Wt=c[ie+W+c[ae+q+c[se+j+c[ce+Ce]]]]%32,qt=c[ie+Ae+c[ae+ye+c[se+_e+c[ce+U]]]]%32,jt=c[ie+z+c[ae+O+c[se+V+c[ce+ut]]]]%32,Xt=c[ie+1+c[ae+1+c[se+1+c[ce+1]]]]%32,le=.6-M*M-A*A-E*E-R*R;le<0?l=0:(le*=le,l=le*le*this.dot4(i[Ht],M,A,E,R));let pe=.6-Oe*Oe-Ve*Ve-ke*ke-He*He;pe<0?f=0:(pe*=pe,f=pe*pe*this.dot4(i[Wt],Oe,Ve,ke,He));let ue=.6-We*We-qe*qe-je*je-Xe*Xe;ue<0?d=0:(ue*=ue,d=ue*ue*this.dot4(i[qt],We,qe,je,Xe));let fe=.6-Ze*Ze-Ye*Ye-Qe*Qe-Ke*Ke;fe<0?u=0:(fe*=fe,u=fe*fe*this.dot4(i[jt],Ze,Ye,Qe,Ke));let he=.6-$e*$e-Je*Je-et*et-tt*tt;return he<0?x=0:(he*=he,x=he*he*this.dot4(i[Xt],$e,Je,et,tt)),27*(l+f+d+u+x)}};var Me=class s extends D{constructor(t,o,n,r,i,a,c){super(),this.width=n!==void 0?n:512,this.height=r!==void 0?r:512,this.clear=!0,this.camera=o,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Nt(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Z(this.width,this.height,{type:X}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new F({defines:Object.assign({},ge.defines),uniforms:N.clone(ge.uniforms),vertexShader:ge.vertexShader,fragmentShader:ge.fragmentShader,blending:G,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Et,this.normalMaterial.blending=G,this.pdMaterial=new F({defines:Object.assign({},Se.defines),uniforms:N.clone(Se.uniforms),vertexShader:Se.vertexShader,fragmentShader:Se.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new F({defines:Object.assign({},ve.defines),uniforms:N.clone(ve.uniforms),vertexShader:ve.vertexShader,fragmentShader:ve.fragmentShader,blending:G}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new F({uniforms:N.clone($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:nt,blendDst:me,blendEquation:de,blendSrcAlpha:rt,blendDstAlpha:me,blendEquationAlpha:de}),this.blendMaterial=new F({uniforms:N.clone(Ne.uniforms),vertexShader:Ne.vertexShader,fragmentShader:Ne.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:St,blendSrc:nt,blendDst:me,blendEquation:de,blendSrcAlpha:rt,blendDstAlpha:me,blendEquationAlpha:de}),this.fsQuad=new H(null),this.originalClearColor=new k,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),c!==void 0&&this.updatePdMaterial(c)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,o){t!==void 0?(this.depthTexture=t,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Ct,this.depthTexture.format=Tt,this.depthTexture.type=Lt,this.normalRenderTarget=new Z(this.width,this.height,{minFilter:it,magFilter:it,type:X,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let o=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,o=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,o=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ct(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,o,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=G,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=G,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=G,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:o);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=G,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=G,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,o,n,r,i){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),c=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,r!=null&&(t.setClearColor(r),t.setClearAlpha(i||0),t.clear()),this.fsQuad.material=o,this.fsQuad.render(t),t.autoClear=c,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,o,n,r,i){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),c=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,r=o.clearColor||r,i=o.clearAlpha||i,r!=null&&(t.setClearColor(r),t.setClearAlpha(i||0),t.clear()),this.scene.overrideMaterial=o,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=c,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,o){this.width=t,this.height=o,this.gtaoRenderTarget.setSize(t,o),this.normalRenderTarget.setSize(t,o),this.pdRenderTarget.setSize(t,o),this.gtaoMaterial.uniforms.resolution.value.set(t,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,o=this._visibilityCache;t.traverse(function(n){o.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,o=this._visibilityCache;t.traverse(function(n){let r=o.get(n);n.visible=r}),o.clear()}generateNoise(t=64){let o=new Ie,n=t*t*4,r=new Uint8Array(n);for(let a=0;a<t;a++)for(let c=0;c<t;c++){let h=a,p=c;r[(a*t+c)*4]=(o.noise(h,p)*.5+.5)*255,r[(a*t+c)*4+1]=(o.noise(h+t,p)*.5+.5)*255,r[(a*t+c)*4+2]=(o.noise(h,p+t)*.5+.5)*255,r[(a*t+c)*4+3]=(o.noise(h+t,p+t)*.5+.5)*255}let i=new Pe(r,t,t,bt,Ft);return i.wrapS=K,i.wrapT=K,i.needsUpdate=!0,i}};Me.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var It={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ue=class extends D{constructor(){super();let t=It;this.uniforms=N.clone(t.uniforms),this.material=new wt({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new H(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===At?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ft?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ht?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===De&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ze(s,t=!1){let o=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),i={},a={},c=s[0].morphTargetsRelative,h=new Re,p=0;for(let l=0;l<s.length;++l){let f=s[l],d=0;if(o!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;i[u]===void 0&&(i[u]=[]),i[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(o)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(p,u,l),p+=u}}if(o){let l=0,f=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let x=0;x<u.count;++x)f.push(u.getX(x)+l);l+=s[d].attributes.position.count}h.setIndex(f)}for(let l in i){let f=Ut(i[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,f)}for(let l in a){let f=a[l][0].length;if(f===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let d=0;d<f;++d){let u=[];for(let C=0;C<a[l].length;++C)u.push(a[l][C][d]);let x=Ut(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(x)}}return h}function Ut(s){let t,o,n,r=-1,i=0;for(let p=0;p<s.length;++p){let l=s[p];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=l.itemSize),o!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=l.count*o}let a=new t(i),c=new Ee(a,o,n),h=0;for(let p=0;p<s.length;++p){let l=s[p];if(l.isInterleavedBufferAttribute){let f=h/o;for(let d=0,u=l.count;d<u;d++)for(let x=0;x<o;x++){let C=l.getComponent(d,x);c.setComponent(d+f,x,C)}}else a.set(l.array,h);h+=l.count*o}return r!==void 0&&(c.gpuType=r),c}var Te=new URLSearchParams(location.search),io=Te.has("simples"),Vt=matchMedia("(max-width: 760px)").matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),zt=(Te.has("hq")||!Vt)&&!Te.has("noao");function ao(){return new Promise(s=>{let t=()=>window.__ready&&window.__app?s():setTimeout(t,150);t()})}var kt=`
varying vec3 vWPos; varying float vStage;
float rh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rh2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int k = 0; k < 4; k++) { s += a * vn(p); p *= 2.03; a *= 0.5; } return s; }
`;function so(s){let t=s.onBeforeCompile;s.onBeforeCompile=(n,r)=>{t&&t(n,r),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; attribute float aStage; varying float vStage;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vStage = aStage;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",((window.__realismCfg||{}).remapFacade===!1?"":`#define REMAP_FACADE
`)+`#include <common>
`+kt+`
float gRough = -1.0; float gMetal = -1.0; float gBump = 0.0;`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec3 P = vWPos;
        vec3 wN = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
        vec3 c = diffuseColor.rgb;
        float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float up = abs(wN.y);
        bool brown = c.r > c.g * 1.25 && c.g > c.b * 1.15 && L > 0.05;
        bool green = c.g > c.r * 1.25 && c.g > c.b * 1.25;
        int st = int(vStage + 0.5);
        bool site = st == 5;
        if (!site && (st == 2 || st == 0 || st == 4) && up > 0.22 && up < 0.97 && L < 0.32 && !brown && !green) {
          // telha shingle: fiadas ao longo da queda do telhado
          vec3 dn = normalize(vec3(wN.x, 0.0, wN.z) + 1e-5);
          vec3 sideV = vec3(-dn.z, 0.0, dn.x);
          float u = dot(P, sideV), v = P.y / max(sqrt(1.0 - up * up), 0.2);
          float row = floor(v / 0.2);
          float uu = u / 0.33 + 0.5 * mod(row, 2.0);
          vec2 cell = vec2(floor(uu), row);
          float t = rh2(cell);
          float gx = abs(fract(uu) - 0.5), gy = fract(v / 0.2);
          float seam = smoothstep(0.47, 0.5, gx) + (1.0 - smoothstep(0.0, 0.07, gy));
          #ifdef REMAP_FACADE
          vec3 slate = mix(vec3(0.10, 0.104, 0.112), vec3(0.19, 0.192, 0.205), t);
          #else
          vec3 slate = c * mix(0.75, 1.3, t);
          #endif
          slate *= 0.85 + 0.3 * vn(P * 9.0);
          diffuseColor.rgb = mix(slate, slate * 0.35, clamp(seam, 0.0, 1.0));
          gRough = 0.78 - 0.18 * t; gMetal = 0.0; gBump = 0.03 * clamp(seam, 0.0, 1.0) + 0.01 * vn(P * 40.0);
        } else if (brown) {
          // madeira: r\xE9guas com veio
          vec3 a = up > 0.7 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(-wN.z, 0.0, wN.x) + 1e-5);
          float along = up > 0.7 ? P.x : dot(P, a);
          float across = up > 0.7 ? P.z : P.y;
          float board = floor(across / 0.12);
          float t = rh2(vec2(board, 3.0));
          float grain = vn(vec3(along * 1.6, across * 60.0, board)) * 0.6 + vn(vec3(along * 0.4, across * 140.0, board)) * 0.4;
          float seam = 1.0 - smoothstep(0.0, 0.06, fract(across / 0.12));
          diffuseColor.rgb = c * (0.75 + 0.5 * grain) * (0.85 + 0.3 * t);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.4, seam);
          gRough = 0.55; gMetal = 0.0; gBump = 0.004 * grain + 0.01 * seam;
        } else if (!site && st != 3 && L < 0.04 && !green) {
          // esquadria / metal escuro anodizado
          diffuseColor.rgb = vec3(0.06, 0.058, 0.055);
          gRough = 0.38; gMetal = 0.65; gBump = 0.0;
        } else if (green) {
          // grama: manchas grandes, tufos e pontos secos
          float n = fbm(P * 0.35), m = fbm(P * 1.9), b = vn(P * 38.0), d = vn(P * 7.0);
          vec3 g = c * (0.72 + 0.5 * n) * (0.85 + 0.3 * m) * (0.82 + 0.36 * b);
          g = mix(g, g * vec3(1.25, 1.1, 0.7), smoothstep(0.62, 0.8, d) * 0.5);
          diffuseColor.rgb = g;
          gRough = 0.97; gMetal = 0.0; gBump = 0.012 * b + 0.02 * m;
        } else if (site && L < 0.45 && up > 0.9) {
          // asfalto e cal\xE7ada: agregado fino
          float a1 = vn(P * 90.0), a2 = fbm(P * 0.8), a3 = rh(floor(P * 140.0));
          diffuseColor.rgb = c * (0.82 + 0.25 * a2) * (0.9 + 0.2 * a1) * (0.92 + 0.16 * step(0.93, a3));
          gRough = 0.93; gMetal = 0.0; gBump = 0.0015 * a1;
        } else if (L > 0.45) {
          // pintura clara / bordas de laje
          diffuseColor.rgb = c * (0.96 + 0.06 * vn(P * 18.0));
          gRough = 0.55; gMetal = 0.0; gBump = 0.001 * vn(P * 60.0);
        } else {
          // reboco texturizado (grafiato fino) e concreto
          float n1 = fbm(P * 2.3), n2 = vn(P * 55.0), n3 = vn(P * 160.0);
          // paleta dos renders: o reboco escuro do IFC vira o cinza quente da fachada
          #ifdef REMAP_FACADE
          if (!site && L < 0.2 && up < 0.5) c = vec3(0.22, 0.205, 0.19);
          #endif
          diffuseColor.rgb = c * (0.86 + 0.22 * n1) * (0.93 + 0.14 * n2);
          gRough = 0.9; gMetal = 0.0; gBump = 0.004 * n2 + 0.0025 * n3;
        }
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (gRough >= 0.0) roughnessFactor = gRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
if (gMetal >= 0.0) metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        // relevo: gradiente da altura em tela, como o bump map do three
        vec3 vSigmaX = dFdx(-vViewPosition), vSigmaY = dFdy(-vViewPosition);
        vec3 R1 = cross(vSigmaY, normal), R2 = cross(normal, vSigmaX);
        float fDet = dot(vSigmaX, R1);
        vec3 vGrad = sign(fDet) * (dFdx(gBump) * R1 + dFdy(gBump) * R2);
        if (abs(fDet) > 1e-9) normal = normalize(abs(fDet) * normal - vGrad);
      }`)};let o=s.customProgramCacheKey?s.customProgramCacheKey():"";s.customProgramCacheKey=()=>o+"-real1",s.needsUpdate=!0}function pt(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function lt(s,t,o,n){let r=s.attributes.position;for(let i=0;i<r.count;i++)n&&r.getY(i)<=n||r.setXYZ(i,r.getX(i)+(o()-.5)*t,r.getY(i)+(o()-.5)*t*.6,r.getZ(i)+(o()-.5)*t);return s}function J(s){let t=s.index?s.toNonIndexed():s;for(let o of Object.keys(t.attributes))o!=="position"&&t.deleteAttribute(o);return t}function co(s){let t=pt(7),o=[],n=s?5:8;for(let i=0;i<n;i++){let a=i/n,c=1.05*(1-a)**.9+.08,h=.26*(1-a*.5),p=new ot(c,h,s?7:11,1,!0),l=p.attributes.position;for(let f=0;f<l.count;f++)if(l.getY(f)<0){let d=.75+.5*t();l.setXYZ(f,l.getX(f)*d,l.getY(f)-.04*t(),l.getZ(f)*d)}p.translate(0,.08+a*.86+h/2,0),p.rotateY(t()*6.28),o.push(J(p))}let r=new ot(.1,.14,6);return r.translate(0,1,0),o.push(J(r)),ze(o)}function lo(s){let t=pt(3),o=[],n=s?5:9;for(let r=0;r<n;r++){let i=.42+t()*.3,a=lt(new we(i,1),i*.35,t),c=t()*6.28,h=(t()-.35)*1.2,p=r===0?0:.45+t()*.25;a.translate(Math.cos(c)*p*Math.cos(h),Math.sin(h)*p*.7,Math.sin(c)*p*Math.cos(h)),o.push(J(a))}return ze(o)}function po(s){let t=pt(11),o=[],n=s?2:3,r=s?7:11;for(let a=0;a<n;a++){let c=.95-a*.28,h=-.12+a*.13,p=r-a*2;for(let l=0;l<p;l++){let f=l/p*6.28+t()*.4+a,d=lt(new we(.26-a*.03,1),.08,t);d.scale(1,.42,1),d.translate(Math.cos(f)*c,h+(t()-.5)*.05,Math.sin(f)*c),o.push(J(d));let u=new Mt(.025,.035,c,4,1,!0);u.rotateZ(Math.PI/2-.25),u.translate(c/2,h-.06,0),u.rotateY(-f),o.push(J(u))}}let i=lt(new we(.3,1),.08,t);return i.scale(1,.4,1),i.translate(0,.16,0),o.push(J(i)),ze(o)}var uo=`
#include <color_fragment>
{
  vec3 P = vWPos;
  float n1 = fbm(P * 0.9), n2 = vn(P * 6.0), n3 = vn(P * 22.0);
  vec3 c0 = diffuseColor.rgb;
  vec3 c = c0 * (0.68 + 0.55 * n1) * (0.8 + 0.4 * n2);
  c = mix(c, c * vec3(1.18, 1.12, 0.72), smoothstep(0.55, 0.85, n2) * 0.35);
  c *= 0.78 + 0.32 * n3;
  diffuseColor.rgb = c;
}`;function Ot(s){let t=s.onBeforeCompile;s.onBeforeCompile=(n,r)=>{t&&t(n,r),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos;`).replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_INSTANCING
vWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+kt.replace("varying float vStage;","")).replace("#include <color_fragment>",uo).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = 0.85;`)};let o=s.customProgramCacheKey?s.customProgramCacheKey():"";s.customProgramCacheKey=()=>o+"-foliage1",s.needsUpdate=!0}function fo(s,t){let o={cone:co(t),ico:lo(t),cyl:po(t)},n=new Set;s.traverse(r=>{if(!r.isInstancedMesh)return;let i=r.geometry.type,a=r.geometry.parameters||{},c=null;i==="ConeGeometry"&&a.height===1?c=o.cone:i==="IcosahedronGeometry"&&a.radius===1?c=o.ico:i==="CylinderGeometry"&&a.radiusTop===1&&Math.abs(a.height-.35)<1e-6&&(c=o.cyl),c&&(r.geometry=c,n.has(r.material)||(Ot(r.material),n.add(r.material)))}),s.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||!r.material||!r.material.color)return;let i=r.material.color.getHex();(i===2902576||i===3824698)&&!n.has(r.material)&&(Ot(r.material),n.add(r.material))})}(async function(){if(await ao(),io)return;let t=window.__app,o=t.renderer,n=t.scene,r=t.camera,i=()=>window.__invalidate&&window.__invalidate();o.toneMapping=De;let a=new F({side:dt,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new L(0,1,0)},zen:{value:new k(6262730)},hor:{value:new k(13885676)},glow:{value:new k(16773590)},k:{value:1},night:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * viewMatrix * vec4((modelMatrix * vec4(position, 1.0)).xyz, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 sunDir, zen, hor, glow; uniform float k, night; varying vec3 vDir;
      float hs(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hs(i), hs(i + vec3(1,0,0)), f.x), mix(hs(i + vec3(0,1,0)), hs(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hs(i + vec3(0,0,1)), hs(i + vec3(1,0,1)), f.x), mix(hs(i + vec3(0,1,1)), hs(i + vec3(1,1,1)), f.x), f.y), f.z); }
      float stars(vec3 d, float sc, float th){ vec3 q = d * sc; vec3 g = floor(q); float r = hs(g + 13.7);
        vec3 c = vec3(hs(g + 1.3), hs(g + 7.1), hs(g + 3.9)) * 0.6 + 0.2;
        float dist = length(fract(q) - c);
        return step(th, r) * smoothstep(0.22, 0.0, dist) * (0.35 + 1.6 * fract(r * 97.31)); }
      void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.0);
        if (night > 0.5) {
          // c\xE9u noturno: degrad\xEA azul-escuro, Via L\xE1ctea discreta e estrelas
          vec3 c = mix(vec3(0.0042, 0.0075, 0.0170), vec3(0.0006, 0.0010, 0.0032), pow(h, 0.55));
          vec3 axis = normalize(vec3(0.45, 0.35, 0.82));
          float band = exp(-pow(dot(d, axis) / 0.16, 2.0)) * (0.35 + 0.65 * vn3(d * 9.0)) * (0.5 + 0.5 * vn3(d * 30.0));
          c += vec3(0.020, 0.022, 0.032) * band;
          float st = stars(d, 220.0, 0.972) + 0.7 * stars(d, 480.0, 0.975) + band * 0.9 * stars(d, 900.0, 0.94);
          vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.92, 0.8), hs(floor(d * 260.0) + 5.0));
          c += tint * st * 0.9 * smoothstep(0.0, 0.12, d.y);
          c = mix(c, vec3(0.0034, 0.0068, 0.0170), smoothstep(0.10, -0.02, d.y));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
          return;
        }
        vec3 c = mix(hor, zen, pow(h, 0.45));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        c += glow * (pow(s, 12.0) * 0.35 + pow(s, 400.0) * 1.5);
        c = mix(c, hor * 0.85, smoothstep(0.0, -0.25, d.y));
        gl_FragColor = vec4(c * k, 1.0);
        #include <colorspace_fragment>
      }`}),c=new Q(new at(1,32,16),a);c.scale.setScalar(1500),c.frustumCulled=!1,c.raycast=()=>{},c.renderOrder=-10,c.onBeforeRender=(g,v,b)=>c.position.copy(b.position),n.add(c);let h={sunPosition:a.uniforms.sunDir},p=new Pt(o),l=new Gt,f=new Q(new at(50,32,16),a.clone());f.material.uniforms.k.value=1,l.add(f);let d=new Q(new xt(49,32),new _t({color:3820076}));d.rotation.x=-Math.PI/2,d.position.y=-2,l.add(d);let u=null,x=new L(9,9,9),C={esquadrias:1,cobertura:2,fachada:3,fachadaLaje:3,reboco:4,alvenaria:4,acabamentos:4,terreno:5,entorno:5,implantacao:5,rua:5,vizinhos:5};for(let g of t.groups){let v=g.geometry,b=v.attributes.position.count,M=g.userData.bldg==="SITE"?5:C[g.userData.stage]||0;v.setAttribute("aStage",new Ee(new Float32Array(b).fill(M),1))}so(t.mats.opaque);for(let g of t.groups){let v=g.material;g.userData.glass&&v&&(v.roughness=.02,v.metalness=.1,v.envMapIntensity=1.6,v.needsUpdate=!0)}t.ground.material.roughness=1,Te.has("semveg")||fo(n,Vt);let y=null,_=null,m=new I;if(zt){o.getSize(m);let g=o.getPixelRatio(),v=new Z(m.x*g,m.y*g,{type:X,samples:4});y=new Fe(o,v),y.addPass(new Le(n,r)),_=new Me(n,r,m.x,m.y),_.normalMaterial.flatShading=!0,_.normalMaterial.needsUpdate=!0,_.updateGtaoMaterial({radius:.4,distanceExponent:1,thickness:1,scale:1,samples:12}),_.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),_.blendIntensity=.75,Te.has("nogtao")||y.addPass(_),y.addPass(new Ue)}let S=new L,T=0,P=0;window.__realRender=()=>{let g=document.body.classList.contains("night");if(S.copy(t.sun.position).sub(t.sun.target.position).normalize(),c.visible=!0,a.uniforms.night.value=g?1:0,g&&(n.background=null),g)n.environment=u?u.texture:null,n.environmentIntensity=.06;else{n.background=null,h.sunPosition.value.copy(S),n.fog&&n.fog.color.copy(a.uniforms.hor.value),S.distanceTo(x)>.02&&(x.copy(S),f.material.uniforms.sunDir.value.copy(S),u&&u.dispose(),u=p.fromScene(l,.04),n.environment=u.texture);let v=yt.clamp(S.y*3,0,1);n.environmentIntensity=.45+.35*v,o.toneMappingExposure=.95+.15*v}y?(o.getSize(m),(m.x!==T||m.y!==P)&&(T=m.x,P=m.y,y.setPixelRatio(o.getPixelRatio()),y.setSize(m.x,m.y)),_.enabled=!0,y.render()):o.render(n,r)},window.__realism={sky:c,gtao:_,composer:y,HQ:zt},i(),setTimeout(i,300)})();})();

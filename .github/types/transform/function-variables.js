// Displays pure function-valued variables as function declarations in TypeDoc.
import { Converter, ReflectionFlag, ReflectionKind, ReflectionType } from 'typedoc'

// Display pure function-valued variables as functions, without changing source
// files. Callable objects with properties and constructor types stay unchanged.
export function load(app) {
    app.converter.on(Converter.EVENT_RESOLVE_BEGIN, context => {
        const project = context.project
        for (const reflection of project.getReflectionsByKind(ReflectionKind.Variable)) {
            if (!(reflection.type instanceof ReflectionType)) continue
            const declaration = reflection.type.declaration
            const signatures = declaration.signatures
            if (declaration.parent !== reflection || declaration.children?.length
                || declaration.indexSignatures?.length || !signatures?.length
                || !signatures.every(signature => signature.kind === ReflectionKind.CallSignature)) continue

            reflection.kind = ReflectionKind.Function
            reflection.setFlag(ReflectionFlag.Const, false)
            reflection.signatures = signatures
            for (const signature of signatures) {
                signature.name = reflection.name
                signature.parent = reflection
                project.registerReflection(signature, undefined, undefined)
            }
            project.removeReflection(declaration)
            reflection.type = undefined
            reflection.defaultValue = undefined
        }
    }, 1000)
}
